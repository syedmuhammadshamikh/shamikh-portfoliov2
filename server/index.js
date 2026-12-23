import 'dotenv/config'
import { createApp } from './app.js'
import { createContactTransport } from './mailer.js'

const proxyHops = process.env.TRUST_PROXY_HOPS || '0'
if (!/^\d+$/.test(proxyHops)) throw new Error('TRUST_PROXY_HOPS must be a non-negative integer.')

const port = Number(process.env.PORT || 4177)
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be a valid port number.')
createApp({ transporter: createContactTransport(), trustProxyHops: Number(proxyHops) }).listen(port, '0.0.0.0', () => {
  console.log(`Portfolio server listening on port ${port}.`)
})
