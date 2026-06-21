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
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 bg-brand-linen">
      <div className="text-6xl">✓</div>

      <h1 className="font-display font-light text-3xl text-center">
        Thank you for your order
      </h1>

      <p className="text-center text-brand-steel">
        Your payment was successful. A confirmation email will follow shortly.
      </p>

      <Link to="/" className="px-6 py-3 text-white rounded-lg bg-brand-dark">
        Continue shopping
      </Link>
    </main>
  )
}
