import type { NextApiRequest, NextApiResponse } from 'next'
import { timingSafeEqual } from 'crypto'
import { kv } from '@vercel/kv'

// Fails closed: an unset ADMIN_PASSWORD must never allow writes
function isAdminAuthorized(password: unknown): boolean {
  const adminPassword = process.env.ADMIN_PASSWORD
  if (!adminPassword || typeof password !== 'string' || password.length === 0) {
    return false
  }
  const provided = Buffer.from(password)
  const expected = Buffer.from(adminPassword)
  if (provided.length !== expected.length) {
    return false
  }
  return timingSafeEqual(provided, expected)
}

export function getClientIp(req: NextApiRequest): string {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim()
  }
  return req.socket.remoteAddress || 'unknown'
}

// Caps how long we wait for KV — a slow or dead store must not stall requests
export function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error(`Timeout after ${ms}ms`)), ms)
    ),
  ])
}

function windowKey(req: NextApiRequest, scope: string, windowSeconds: number): string {
  const window = Math.floor(Date.now() / 1000 / windowSeconds)
  return `ratelimit:${scope}:${getClientIp(req)}:${window}`
}

async function countHit(key: string, windowSeconds: number): Promise<number> {
  const count = await withTimeout(kv.incr(key), 1500)
  if (count === 1) {
    // Best-effort cleanup; correctness comes from the windowed key
    await withTimeout(kv.expire(key, windowSeconds * 2), 1500).catch(() => {})
  }
  return count
}

// Fixed-window limiter. Fails open: KV problems must never block real orders
export async function rateLimit(
  req: NextApiRequest,
  scope: string,
  limit: number,
  windowSeconds: number
): Promise<boolean> {
  try {
    return (await countHit(windowKey(req, scope, windowSeconds), windowSeconds)) <= limit
  } catch (error) {
    console.error('Rate limit check failed:', error)
    return true
  }
}

// Gate for every endpoint that takes the admin password. Answers the request itself and returns
// false unless the password is right. Counts first, so parallel guesses cannot slip through;
// a right password gives its attempt back, so saving often never locks the farm out.
// Fails closed: without the counter guesses would be unlimited, and saving needs KV anyway
export async function requireAdmin(
  req: NextApiRequest,
  res: NextApiResponse,
  password: unknown
): Promise<boolean> {
  const deny = (status: number, error: string) => {
    res.status(status).json({ success: false, error })
    return false
  }

  const key = windowKey(req, 'admin-auth', 900)
  let count: number
  try {
    count = await countHit(key, 900)
  } catch (error) {
    console.error('Admin rate limit check failed:', error)
    return deny(503, 'Der Speicher ist gerade nicht erreichbar. Bitte später nochmals versuchen.')
  }
  const correct = isAdminAuthorized(password)
  if (correct) {
    // Also while blocked, otherwise a burst of valid saves would use up the attempts
    await withTimeout(kv.decr(key), 1500).catch((error) =>
      console.error('Admin rate limit refund failed:', error)
    )
  }
  if (count > 10) return deny(429, 'Zu viele Versuche. Bitte warten Sie 15 Minuten.')
  return correct || deny(401, 'Falsches Passwort')
}

export function clip(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, maxLength)
}

export function isValidEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}
