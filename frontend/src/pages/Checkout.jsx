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
        <p className="text-brand-steel">Your cart is empty</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-brand-danger">{error}</p>
      </main>
    )
  }

  if (!clientSecret) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-brand-steel">Loading payment...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-brand-linen">
      <div className="max-w-5xl mx-auto px-4 py-16">
        <h1 className="font-display font-light text-3xl text-center mb-10">
          Checkout
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Colonne gauche — récap commande */}
          <div className="bg-white p-6 rounded-xl border border-[#e0d5c8] h-fit">
            <h2 className="font-display font-normal text-xl mb-4">
              Order Summary
            </h2>

            <div className="flex flex-col gap-4 mb-6">
              {cart.map(item => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="w-14 h-14 flex items-center justify-center text-2xl rounded-lg bg-brand-blush">
                    💎
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-display">{item.name}</p>
                    <p className="text-xs text-brand-steel">x{item.quantity}</p>
                  </div>
                  <span className="text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#e0d5c8]">
              <span className="font-display text-lg">Total</span>
              <span className="text-xl font-medium">${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Colonne droite — formulaire de paiement */}
          <div className="bg-white p-6 rounded-xl border border-[#e0d5c8] h-fit">
            <Elements stripe={getStripe()} options={{ clientSecret }}>
              <CheckoutForm />
            </Elements>
          </div>
        </div>
      </div>
    </main>
  )
}
