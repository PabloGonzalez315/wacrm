import { NextRequest, NextResponse } from 'next/server'
import type { EmailOtpType } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const code = searchParams.get('code')
  const tokenHash = searchParams.get('token_hash')
  const type = searchParams.get('type')
  const supabase = await createClient()

  let error: { message: string } | null = null

  if (code) {
    ;({ error } = await supabase.auth.exchangeCodeForSession(code))
  } else if (tokenHash && type) {
    ;({ error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: type as EmailOtpType,
    }))
  } else {
    error = { message: 'Missing authentication token' }
  }

  if (error) {
    const loginUrl = request.nextUrl.clone()
    loginUrl.pathname = '/login'
    loginUrl.search = '?error=auth_callback_failed'
    return NextResponse.redirect(loginUrl)
  }

  const requestedNext = searchParams.get('next')
  const safeNext = requestedNext?.startsWith('/') && !requestedNext.startsWith('//')
    ? requestedNext
    : '/'
  const destination = new URL(safeNext, request.url)

  // Reject URL parser edge cases (e.g. backslashes) that could escape origin.
  if (destination.origin !== request.nextUrl.origin) {
    destination.pathname = '/'
    destination.search = ''
    destination.hash = ''
  }

  return NextResponse.redirect(destination)
}
