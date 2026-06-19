import { useState } from 'react'
import { PaymentElement, LinkAuthenticationElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

export default function CheckoutForm() {
  // useStripe / useElements donnent accès au contexte fourni par <Elements>
  // dans Checkout.jsx — même principe que useAuth() avec AuthProvider
  const stripe   = useStripe()
  const elements = useElements()
  const { clearCart } = useCart()
  const navigate = useNavigate()

  // Stocke l'email tapé dans LinkAuthenticationElement, pour le transmettre
  // à Stripe au moment de confirmer le paiement
  const [email, setEmail]     = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault() // empêche le rechargement natif du <form>
    if (!stripe || !elements) return

    setLoading(true)
    setError(null)

    // Confirme le paiement directement avec Stripe.
    // En cas de succès, Stripe redirige immédiatement vers return_url —
    // le code dans le else ci-dessous n'est jamais atteint dans ce cas précis,
    // c'est pour ça que clearCart() vit dans CheckoutSuccess.jsx, pas ici.
    const { error: stripeError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: 'http://localhost:5173/checkout/success',
        // Transmet l'email saisi pour qu'il soit accessible
        // côté backend via paymentIntent.receipt_email dans le webhook
        receipt_email: email || undefined,
      },
    })

    if (stripeError) {
      setError(stripeError.message)
      setLoading(false)
    } else {
      clearCart()
      navigate('/checkout/success')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Champ email Stripe officiel : sert à la fois de champ de contact
          et d'activation du système Link (auto-remplissage carte) */}
      <LinkAuthenticationElement
        onChange={(e) => setEmail(e.value.email)}
      />

      <div className="mt-4">
        {/* Formulaire de carte bancaire (numéro, expiration, CVC) */}
        <PaymentElement />
      </div>

      {error && (
        <p className="text-sm mt-4" style={{ color: 'var(--brand-danger)' }}>
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full py-3 text-white rounded-lg mt-6"
        style={{ background: 'var(--brand-dark)' }}
      >
        {loading ? 'Processing...' : 'Pay now'}
      </button>
    </form>
  )
}
