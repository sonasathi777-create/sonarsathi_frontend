import { SignOutButton, UserProfile, useUser } from '@clerk/react'
import { FiArrowUpRight, FiLogOut } from 'react-icons/fi'
import './profile.css'
import { Link, Navigate } from 'react-router-dom'
import { clerkEnabled } from '../lib/auth'
import AccountRecords from '../components/AccountRecords'

function ClerkProfile() {
  const { isLoaded, isSignedIn } = useUser()
  if (!isLoaded) return <p role="status">Loading your account…</p>
  if (!isSignedIn) return <Navigate to="/login" replace />
  return <section className="container account-page" aria-labelledby="account-heading">
    <div className="account-heading">
      <h1 id="account-heading">My account</h1>
      <div className="account-actions">
        <Link to="/jewellery">Explore jewellery <FiArrowUpRight aria-hidden /></Link>
        <SignOutButton redirectUrl="/"><button type="button"><FiLogOut aria-hidden /> Sign out</button></SignOutButton>
      </div>
    </div>
    <AccountRecords />
    <UserProfile routing="hash" appearance={{
      variables: { colorPrimary: '#11554d', colorForeground: '#153f3a', fontFamily: 'inherit' },
      elements: {
        rootBox: { width: '100%', maxWidth: '100%' },
        cardBox: { width: '100%', maxWidth: '100%', height: 'auto', border: '1px solid var(--border)', boxShadow: 'none' },
        navbar: { background: '#f5f4ed' },
        navbarButton: { minHeight: '44px' },
      },
    }} />
  </section>
}
export default function Profile() { return clerkEnabled ? <ClerkProfile /> : <Navigate to="/login" replace /> }
