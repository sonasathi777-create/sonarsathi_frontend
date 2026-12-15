import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import './typography.css'
import './tailwind.css'
import './jewellery-theme.css'
import './tablet.css'
import { ClerkProvider } from '@clerk/react'
import ClerkSessionBridge from './components/ClerkSessionBridge'
import { clerkPublishableKey } from './lib/auth'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {clerkPublishableKey ? <ClerkProvider publishableKey={clerkPublishableKey} signInUrl="/login" signUpUrl="/register" signInFallbackRedirectUrl="/account" signUpFallbackRedirectUrl="/account"><ClerkSessionBridge><App /></ClerkSessionBridge></ClerkProvider> : <App />}
  </StrictMode>,
)
