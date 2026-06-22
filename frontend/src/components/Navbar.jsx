import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import MegaMenu from './MegaMenu'
import MobileMenu from './MobileMenu'

export default function Navbar() {
  const { count, openCart } = useCart()
  const { user, signout }   = useAuth()
  const navigate            = useNavigate()

  const handleSignout = () => {
    signout()
    navigate('/')
  }

  return (
    <nav className="sticky top-0 z-30 bg-white border-b border-[#e0d5c8]">
      <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <MobileMenu />
          <Link to="/" className="font-display font-light text-3xl">
            Lumière
          </Link>
        </div>

        <MegaMenu />

        <div className="flex items-center gap-6">
          {user ? (
            <Link to="/account" aria-label="My account">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-brand-dark">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" />
              </svg>
            </Link>
          ) : (
            <Link to="/login" aria-label="Sign in">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-brand-dark">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" />
              </svg>
            </Link>
          )}

          <button onClick={openCart} className="relative" aria-label="Cart">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-brand-dark">
              <path d="M6 8h12l-1 12H7L6 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 text-[10px] text-white rounded-full flex items-center justify-center bg-brand-gold">
                {count}
              </span>
            )}
          </button>

          {user && (
            <button onClick={handleSignout} aria-label="Sign out">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-brand-steel">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}
