import type { NextApiRequest, NextApiResponse } from 'next'
import { requireAdmin } from '@/lib/apiHelpers'

type AuthResponse = {
  success: boolean
  message?: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<AuthResponse>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' })
  }

  if (await requireAdmin(req, res, req.body?.password)) {
    return res.status(200).json({ success: true })
  }
}
