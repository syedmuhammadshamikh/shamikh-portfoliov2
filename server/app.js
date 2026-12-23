import express from 'express'
import rateLimit from 'express-rate-limit'
import { fileURLToPath } from 'node:url'

export const contactEmail = 'smshamikhulamin@gmail.com'

export function createApp({ transporter, trustProxyHops = 0, serveStatic = true } = {}) {
  const app = express()
  if (trustProxyHops > 0) app.set('trust proxy', trustProxyHops)

  const contactLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many messages. Please try again later.' },
  })

  app.post('/api/contact', contactLimit, express.json({ limit: '8kb' }), async (req, res) => {
    const { name, email, message } = req.body || {}
    if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
      return res.status(400).json({ error: 'Please provide your name, email and message.' })
    }

    const senderName = name.trim()
    const senderEmail = email.trim()
    const text = message.trim()
    if (!senderName || senderName.length > 100 || !senderEmail || senderEmail.length > 254 ||
      !/^[^\s@<>(),;:\\"\[\]]+@[^\s@<>(),;:\\"\[\]]+\.[^\s@<>(),;:\\"\[\]]+$/.test(senderEmail) || !text || text.length > 2000) {
      return res.status(400).json({ error: 'Please provide a valid name, email and message.' })
    }
    if (!transporter) {
      return res.status(503).json({ error: 'The contact form is not configured. Please use the email link instead.' })
    }

    try {
      const result = await transporter.sendMail({
        from: contactEmail,
        to: contactEmail,
        replyTo: senderEmail,
        subject: 'New portfolio enquiry',
        text: `Name: ${senderName}\nEmail: ${senderEmail}\n\n${text}`,
      })
      if (!result.accepted?.some((address) => typeof address === 'string' && address.toLowerCase() === contactEmail)) {
        console.error('Contact email was not accepted by the mail server.')
        return res.status(502).json({ error: 'The message could not be sent. Please try again or use the email link.' })
      }
      return res.json({ ok: true })
    } catch (error) {
      console.error('Contact email delivery failed:', error.code || 'unknown error')
      return res.status(502).json({ error: 'The message could not be sent. Please try again or use the email link.' })
    }
  })

  if (serveStatic) app.use(express.static(fileURLToPath(new URL('../dist', import.meta.url))))
  app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
      return res.status(400).json({ error: 'The message could not be read.' })
    }
    if (error.type === 'entity.too.large') {
      return res.status(413).json({ error: 'The message is too large.' })
    }
    console.error('Contact server error:', error.code || 'unknown error')
    return res.status(500).json({ error: 'Something went wrong. Please try again or use the email link.' })
  })
  return app
}
