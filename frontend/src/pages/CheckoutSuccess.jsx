import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function CheckoutSuccess() {
  const { clearCart, closeCart } = useCart()

  useEffect(() => {
    clearCart()
    closeCart()
  }, [])

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center gap-6 px-4"
      style={{ background: 'var(--brand-linen)' }}
    >
      <div className="text-6xl">✓</div>

      <h1
        className="text-3xl text-center"
        style={{ fontFamily: 'var(--font-display)', fontWeight: 300 }}
      >
        Thank you for your order
      </h1>

      <p className="text-center" style={{ color: 'var(--brand-steel)' }}>
        Your payment was successful. A confirmation email will follow shortly.
      </p>

      <Link
        to="/"
        className="px-6 py-3 text-white rounded-lg"
        style={{ background: 'var(--brand-dark)' }}
      >
        Continue shopping
      </Link>
    </main>
  )
}
