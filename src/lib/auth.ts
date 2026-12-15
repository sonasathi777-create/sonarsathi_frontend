export const clerkPublishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || ''
export const clerkEnabled = Boolean(clerkPublishableKey)
let tokenProvider: (() => Promise<string | null>) | null = null
export function setTokenProvider(provider: (() => Promise<string | null>) | null) { tokenProvider = provider }
export async function sessionToken() { return tokenProvider ? tokenProvider() : null }
