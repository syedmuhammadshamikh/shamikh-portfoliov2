import 'dotenv/config'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createApp } from './server/app.js'
import { createContactTransport } from './server/mailer.js'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'contact-api',
      apply: 'serve',
      configureServer(server) {
        server.middlewares.use(createApp({ transporter: createContactTransport(), serveStatic: false }))
      },
    },
  ],
})
