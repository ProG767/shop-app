import { useEffect, useState } from 'react'
import { Elements } from '@stripe/react-stripe-js'
import { getStripe } from '../stripe'
import { createPaymentIntent } from '../api/api'
import { useCart } from '../context/CartContext'
import CheckoutForm from '../components/CheckoutForm'

export default function Checkout() {
  const { cart, total } = useCart()
  const [clientSecret, setClientSecret] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (cart.length === 0) return
    createPaymentIntent(cart)
      .then(data => setClientSecret(data.clientSecret))
      .catch(err => setError(err.message))
  }, [cart])

  if (cart.length === 0) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p style={{ color: 'var(--brand-steel)' }}>Your cart is empty</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p style={{ color: 'var(--brand-danger)' }}>{error}</p>
      </main>
    )
  }

  if (!clientSecret) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p style={{ color: 'var(--brand-steel)' }}>Loading payment...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen" style={{ background: 'var(--brand-linen)' }}>
      <div className="max-w-md mx-auto px-4 py-16">
        <h1
          className="text-3xl text-center mb-2"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 300 }}
        >
          Checkout
        </h1>
        <p className="text-center mb-8" style={{ color: 'var(--brand-steel)' }}>
          Total: ${total.toFixed(2)}
        </p>

        <div className="bg-white p-6 rounded-xl" style={{ border: '0.5px solid #e0d5c8' }}>
          <Elements stripe={getStripe()} options={{ clientSecret }}>
            <CheckoutForm />
          </Elements>
        </div>
      </div>
    </main>
  )
}
