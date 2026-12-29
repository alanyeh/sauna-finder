import { createClient } from '@supabase/supabase-js'
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'
import sharp from 'sharp'
import { randomUUID } from 'node:crypto'
import { isAdmin } from '../src/lib/admin.js'

const env = process.env
const origin = 'https://sauna-photos.kommasauna.com'

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  const fail = (status, error) => res.status(status).json({ error })
  if (req.method !== 'POST') return fail(405, 'POST required')
  const token = req.headers.authorization?.match(/^Bearer (\S+)$/)?.[1]
  if (!token) return fail(401, 'Sign in as an administrator.')
  try {
    const auth = createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY, {
      auth: { persistSession: false, autoRefreshToken: false }
    })
    const { data, error } = await auth.auth.getUser(token)
    if (error || !data.user?.email_confirmed_at || !isAdmin(data.user)) return fail(403, 'Admin account required.')
    const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = env
    if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY)
      return fail(503, 'R2 uploads need server credentials. You can paste a public R2 photo URL instead.')
    const bucket = new S3Client({
      endpoint: 'https://' + R2_ACCOUNT_ID + '.r2.cloudflarestorage.com',
      region: 'auto', forcePathStyle: true,
      credentials: { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY }
    })
    let bytes
    const { image, reference } = req.body || {}
    if (typeof image === 'string' && image.length <= 4200000) {
      bytes = Buffer.from(image, 'base64')
    } else if (typeof reference === 'string' && /^places\/[\w-]+\/photos\/[\w-]+$/.test(reference)) {
      const key = env.GOOGLE_PLACES_API_KEY || env.VITE_GOOGLE_MAPS_API_KEY
      const response = await fetch('https://places.googleapis.com/v1/' + reference +
        '/media?maxWidthPx=1600&key=' + encodeURIComponent(key), { signal: AbortSignal.timeout(12000) })
      if (!response.ok) return fail(502, 'Google Places photo unavailable. Check the server Places API key.')
      bytes = Buffer.from(await response.arrayBuffer())
    } else return fail(400, 'Expected a supported image or a Places photo reference.')
    const photo = sharp(bytes, { limitInputPixels: 40000000 })
    const meta = await photo.metadata().catch(() => null)
    if (!['jpeg', 'png', 'webp', 'avif', 'heif'].includes(meta?.format)) return fail(400, 'Unsupported image.')
    const body = await photo.rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 83 }).toBuffer()
    const Key = 'uploads/' + randomUUID() + '.webp'
    await bucket.send(new PutObjectCommand({ Bucket: 'sauna-finder-photos', Key, Body: body,
      ContentType: 'image/webp', CacheControl: 'public, max-age=31536000, immutable' }))
    return res.status(201).json({ url: origin + '/' + Key })
  } catch {
    return fail(502, 'Could not process or store the photo. Check authentication and R2 access.')
  }
}
