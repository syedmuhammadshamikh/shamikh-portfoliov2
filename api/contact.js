import { createApp } from '../server/app.js'
import { createContactTransport } from '../server/mailer.js'

export default createApp({
  transporter: createContactTransport(),
  trustProxyHops: 1,
  serveStatic: false,
})
