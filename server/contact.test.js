import assert from 'node:assert/strict'
import { once } from 'node:events'
import test from 'node:test'
import { contactEmail, createApp } from './app.js'
import vercelApp from '../api/contact.js'

async function withServer(transporter, run, app = createApp({ transporter })) {
  const server = app.listen(0, '127.0.0.1')
  await once(server, 'listening')
  try {
    await run(`http://127.0.0.1:${server.address().port}/api/contact`)
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()))
  }
}

function post(url, body) {
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

const message = { name: 'Test Visitor', email: 'visitor@example.test', message: 'Hello!' }

test('Vercel entry point handles contact requests and enforces the body limit', async () => {
  await withServer(null, async (url) => {
    assert.equal((await post(url, { ...message, email: 'invalid' })).status, 400)
    assert.equal((await post(url, { ...message, message: 'x'.repeat(9000) })).status, 413)
  }, vercelApp)
})

test('sends a validated message to the owner with a reply-to address', async () => {
  const sent = []
  await withServer({ sendMail: async (mail) => { sent.push(mail); return { accepted: [contactEmail] } } }, async (url) => {
    const response = await post(url, message)
    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), { ok: true })
    assert.equal(sent[0].to, contactEmail)
    assert.equal(sent[0].from, contactEmail)
    assert.equal(sent[0].replyTo, message.email)
    assert.match(sent[0].text, /Test Visitor[\s\S]*visitor@example\.test[\s\S]*Hello!/)
  })
})

test('rejects invalid input without sending', async () => {
  let sends = 0
  await withServer({ sendMail: async () => { sends += 1 } }, async (url) => {
    for (const body of [
      { ...message, name: '  ' },
      { ...message, email: 'bad@example.test\nBcc: other@example.test' },
      { ...message, message: 'x'.repeat(2001) },
    ]) {
      assert.equal((await post(url, body)).status, 400)
    }
    assert.equal(sends, 0)
  })
})

test('reports unconfigured and unaccepted delivery instead of success', async () => {
  await withServer(null, async (url) => {
    const response = await post(url, message)
    assert.equal(response.status, 503)
    assert.ok((await response.json()).error)
  })
  await withServer({ sendMail: async () => ({ accepted: [] }) }, async (url) => {
    const response = await post(url, message)
    assert.equal(response.status, 502)
    assert.ok((await response.json()).error)
  })
  await withServer({ sendMail: async () => { throw Object.assign(new Error('SMTP failed'), { code: 'EAUTH' }) } }, async (url) => {
    const response = await post(url, message)
    assert.equal(response.status, 502)
    assert.ok((await response.json()).error)
  })
})
