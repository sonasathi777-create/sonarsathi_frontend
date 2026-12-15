import { useAuth } from '@clerk/react'
import { Fragment, useLayoutEffect, type ReactNode } from 'react'
import { setTokenProvider } from '../lib/auth'

export default function ClerkSessionBridge({ children }: { children: ReactNode }) {
  const { getToken, isLoaded, sessionId } = useAuth()
  useLayoutEffect(() => { setTokenProvider(getToken); return () => setTokenProvider(null) }, [getToken])
  if (!isLoaded) return <main className="container section" role="status">Loading account access…</main>
  return <Fragment key={sessionId ?? "guest"}>{children}</Fragment>
}
