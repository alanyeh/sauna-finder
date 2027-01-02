import { supabase } from '../supabase'

export function publicPhoto(value) {
  const url = new URL(value)
  if (url.origin !== 'https://sauna-photos.kommasauna.com' || url.username || url.password ||
      !/\.(webp|jpe?g|png|avif)$/i.test(url.pathname) || url.search || url.hash)
    throw new Error('Use a public image URL on sauna-photos.kommasauna.com.')
  return url.href
}

export async function uploadPhoto(fileOrReference) {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) throw new Error('Please sign in again.')
  let payload
  if (typeof fileOrReference === 'string') {
    payload = { reference: fileOrReference }
  } else {
    const bitmap = await createImageBitmap(fileOrReference)
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    payload = { image: canvas.toDataURL('image/webp', 0.9).split(',')[1] }
  }
  const response = await fetch('/api/sauna-photo', {
    method: 'POST', headers: { Authorization: 'Bearer ' + session.access_token, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok || !result.url) throw new Error(result.error || 'Photo upload failed.')
  return publicPhoto(result.url)
}
