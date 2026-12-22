import { profile } from './profile.js'

export const contactEndpoint = 'https://formsubmit.co/ajax/' + profile.email

export function mailLink({ name, email, message }) {
  const text = message + '\n\n' + name + '\n' + email
  return 'mailto:' + profile.email + '?subject=Portfolio%20inquiry&body=' + encodeURIComponent(text)
}

export async function sendMessage({ name, email, message }) {
  const response = await fetch(contactEndpoint, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: new URLSearchParams({
      name,
      email,
      message,
      _subject: 'New message from Pooja’s portfolio',
      _template: 'table',
      _honey: '',
    }),
    signal: AbortSignal.timeout(35000),
    credentials: 'omit',
  })
  const result = await response.json()
  // A successful HTTP response can also mean that the owner needs to activate the form.
  if (/activat|confirm (?:your|the) (?:form|email)/i.test(result?.message ?? '')) return 'activation'
  if (response.ok && (result?.success === true || result?.success === 'true')) return 'accepted'
  return 'unconfirmed'
}
