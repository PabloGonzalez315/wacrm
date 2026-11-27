import { beforeEach, describe, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'

const mocks = vi.hoisted(() => ({
  exchangeCodeForSession: vi.fn(),
  verifyOtp: vi.fn(),
}))

vi.mock('@/lib/supabase/server', () => ({
  createClient: async () => ({
    auth: {
      exchangeCodeForSession: mocks.exchangeCodeForSession,
      verifyOtp: mocks.verifyOtp,
    },
  }),
}))

import { GET } from './route'

beforeEach(() => {
  mocks.exchangeCodeForSession.mockReset().mockResolvedValue({ error: null })
  mocks.verifyOtp.mockReset().mockResolvedValue({ error: null })
})

describe('auth callback', () => {
  it('exchanges a PKCE code and redirects to a safe relative destination', async () => {
    const response = await GET(
      new NextRequest('https://crm.test/auth/callback?code=pkce-code&next=/reset-password'),
    )

    expect(mocks.exchangeCodeForSession).toHaveBeenCalledWith('pkce-code')
    expect(response.headers.get('location')).toBe('https://crm.test/reset-password')
  })

  it('verifies token_hash links and redirects to the requested path', async () => {
    const response = await GET(
      new NextRequest('https://crm.test/auth/callback?token_hash=hash&type=recovery&next=/reset-password'),
    )

    expect(mocks.verifyOtp).toHaveBeenCalledWith({ token_hash: 'hash', type: 'recovery' })
    expect(response.headers.get('location')).toBe('https://crm.test/reset-password')
  })

  it.each(['https://attacker.test', '//attacker.test/path'])('rejects unsafe next value %s', async (next) => {
    const response = await GET(
      new NextRequest(`https://crm.test/auth/callback?code=pkce-code&next=${encodeURIComponent(next)}`),
    )

    expect(response.headers.get('location')).toBe('https://crm.test/')
  })

  it('redirects failed callbacks to login with an error query', async () => {
    mocks.exchangeCodeForSession.mockResolvedValue({ error: new Error('invalid code') })

    const response = await GET(
      new NextRequest('https://crm.test/auth/callback?code=bad-code'),
    )

    expect(response.headers.get('location')).toBe('https://crm.test/login?error=auth_callback_failed')
  })
})
