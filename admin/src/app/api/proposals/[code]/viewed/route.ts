import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getSession } from '@/lib/session'

const ALLOWED_ORIGIN = process.env.PMAX_ORIGIN ?? 'https://pmax.online'

function cors(res: NextResponse) {
  res.headers.set('Access-Control-Allow-Origin', ALLOWED_ORIGIN)
  res.headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type')
  // The proposal page sends this request with credentials, so that an admin
  // session cookie (same site: pmax.online → admin.pmax.online) comes along.
  res.headers.set('Access-Control-Allow-Credentials', 'true')
  return res
}

export async function OPTIONS() {
  return cors(new NextResponse(null, { status: 204 }))
}

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ code: string }> },
) {
  const { code } = await params

  // Our own opens are not client views: skip when the browser is signed in
  // to the admin. Without an admin session (signed out, other browser) the
  // view counts as before.
  if (await getSession()) {
    return cors(NextResponse.json({ ok: true, skipped: 'admin' }))
  }

  // Only set viewed_at on first view
  await db
    .from('offers')
    .update({ viewed_at: new Date().toISOString() })
    .eq('code', code.toUpperCase())
    .is('viewed_at', null)

  return cors(NextResponse.json({ ok: true }))
}
