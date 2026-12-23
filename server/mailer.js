import nodemailer from 'nodemailer'
import { contactEmail } from './app.js'

export function createContactTransport() {
  const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')
  if (!password) {
    console.warn('Contact form is disabled: set GMAIL_APP_PASSWORD in .env.')
    return null
  }
  return nodemailer.createTransport({ service: 'gmail', auth: { user: contactEmail, pass: password } })
}
