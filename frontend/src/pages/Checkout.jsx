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
    <main className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 pt-12 pb-24">
        <h1 className="font-display font-light text-3xl mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Colonne gauche — récap commande, plus étroite */}
          <div>
            <div className="bg-brand-pale border border-[#e0d5c8] rounded-lg p-5 h-fit">
              <h2 className="font-display font-normal text-lg mb-4">
                Order Summary
              </h2>

              <div className="flex flex-col gap-3 mb-4">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-brand-pale flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-display">{item.name}</p>
                      <p className="text-xs text-brand-steel">x{item.quantity}</p>
                    </div>
                    <span className="text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm mb-2 pt-3 border-t border-[#e0d5c8]">
                <span className="text-brand-steel">Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm mb-3">
                <span className="text-brand-steel">Shipping</span>
                <span className="text-green-700">Free</span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#e0d5c8]">
                <span className="font-medium">Total</span>
                <span className="text-lg font-medium">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Colonne droite — formulaire de paiement, plus large */}
          <div className="lg:col-span-2">
            <div className="bg-brand-pale border border-[#e0d5c8] rounded-lg p-6">
              <Elements stripe={getStripe()} options={{ clientSecret }}>
                <CheckoutForm />
              </Elements>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
