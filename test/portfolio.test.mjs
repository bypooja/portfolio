import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { sendMessage, contactEndpoint, mailLink } from '../src/contact.js'
import { skills, experience, projects, profile, tracks } from '../src/profile.js'

test('both entry points work with relative asset URLs on a static host', async () => {
  for (const file of ['dist/index.html', 'dist/fast/index.html']) {
    const html = await readFile(file, 'utf8')
    const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1])
    assert.ok(refs.length >= 3)
    for (const ref of refs) {
      assert.match(ref, /^\.\.?\//)
      assert.ok((await readFile(join(dirname(file), ref))).length)
    }
    if (file.includes('/fast/')) assert.doesNotMatch(html, /\.webp/)
    else assert.match(html, /lab-portrait.webp/)
  }
  assert.deepEqual(await readFile('dist/Pooja-Resume.pdf'), await readFile('public/Pooja-Resume.pdf'))
})

test('no server code, inbox, or runtime API calls are deployed', async () => {
  for (const file of await readdir('dist', { recursive: true })) {
    assert.doesNotMatch(file, /\.jsonl$|\.mjs$|(^|\/)\.env|^data\//)
    if (file.endsWith('.js')) {
      const javascript = await readFile(join('dist', file), 'utf8')
      assert.doesNotMatch(javascript, /\/api\/(?:contact|previews)|messages\.jsonl/)
    }
  }
  for (const track of tracks) assert.equal(new URL(track.preview).hostname, 'audio-ssl.itunes.apple.com')
})

const sample = { name: 'Example', email: 'visitor@example.com', message: 'Hello & thanks!\nNew line.' }
test('contact submissions go to the configured inbox and preserve reply details', async (t) => {
  const request = t.mock.method(globalThis, 'fetch', async () => Response.json({ success: 'true' }))
  assert.equal(await sendMessage(sample), 'accepted')
  const [endpoint, opts] = request.mock.calls[0].arguments
  assert.equal(endpoint, contactEndpoint)
  assert.equal(endpoint, 'https://formsubmit.co/ajax/' + profile.email)
  assert.equal(opts.method, 'POST')
  assert.equal(opts.credentials, 'omit')
  for (const [key, value] of Object.entries(sample)) assert.equal(opts.body.get(key), value)
  assert.equal(opts.body.get('_honey'), '')
})

test('activation, rejection and service errors cannot trigger success', async (t) => {
  const results = [
    Response.json({ success: true, message: 'Please activate your form first' }),
    Response.json({ success: 'false' }),
    Response.json({ success: 'true' }, { status: 503 }),
    new Response('Bad gateway', { status: 502 }),
  ]
  t.mock.method(globalThis, 'fetch', async () => results.shift())
  assert.equal(await sendMessage(sample), 'activation')
  assert.equal(await sendMessage(sample), 'unconfirmed')
  assert.equal(await sendMessage(sample), 'unconfirmed')
  await assert.rejects(sendMessage(sample))
  const draft = new URL(mailLink(sample))
  assert.equal(draft.protocol, 'mailto:')
  assert.equal(draft.pathname, profile.email)
  for (const value of Object.values(sample)) assert.ok(draft.searchParams.get('body').includes(value))
})

test('all technology assets, roles and project data are present', async () => {
  assert.equal(experience.length, 5)
  assert.ok(experience.every((job) => job.dates && job.detail && job.company))
  assert.equal(skills.length, 5)
  for (const group of skills) {
    assert.equal(group.tools.length, 4)
    for (const [name, slug, detail] of group.tools) {
      assert.ok(name && detail)
      assert.ok((await readFile('dist/icons/' + slug + '.svg')).length)
    }
  }
  const skin = projects.find((p) => p.id === 'skin')
  assert.ok(['React', 'TypeScript', 'FastAPI'].every((name) => skin.stack.includes(name)))
})
