import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { count, openCart } = useCart()
  const { user, signout }   = useAuth()
  const navigate            = useNavigate()

  const handleSignout = () => {
    signout()
    navigate('/')
  }

  return (
    <nav
      className="sticky top-0 z-30 bg-white"
      style={{ borderBottom: '0.5px solid #e0d5c8' }}
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="text-2xl"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 300 }}
        >
          Lumière
        </Link>

        <div className="flex items-center gap-6">
          {user ? (
            <>
              <Link
                to="/account"
                className="text-sm"
                style={{ color: 'var(--brand-steel)' }}
              >
                {user.email}
              </Link>
              <button
                onClick={handleSignout}
                className="text-sm"
                style={{ color: 'var(--brand-steel)' }}
              >
                Sign out
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="text-sm"
              style={{ color: 'var(--brand-steel)' }}
            >
              Sign in
            </Link>
          )}

          <button onClick={openCart} className="relative">
            <span className="text-2xl">🛍️</span>
            {count > 0 && (
              <span
                className="absolute -top-2 -right-2 text-xs text-white rounded-full flex items-center justify-center"
                style={{ background: 'var(--brand-gold)', width: '20px', height: '20px' }}
              >
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  )
}
