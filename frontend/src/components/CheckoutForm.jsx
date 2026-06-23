import { useState } from 'react'
import { PaymentElement, LinkAuthenticationElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function CheckoutForm() {
  const stripe   = useStripe()
  const elements = useElements()
  const { clearCart } = useCart()
  const { user }       = useAuth()
  const navigate = useNavigate()

  // Si connecté, on pré-remplit avec l'email du compte — sinon, champ vide pour invité
  const [email, setEmail]     = useState(user?.email || '')
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!stripe || !elements) return

    setLoading(true)
    setError(null)

    const { error: stripeError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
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
      <LinkAuthenticationElement
        options={{ defaultValues: { email: user?.email || '' } }}
        onChange={(e) => setEmail(e.value.email)}
      />

      <div className="mt-4">
        <PaymentElement />
      </div>

      {error && (
        <p className="text-sm mt-4 text-brand-danger">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full py-3 text-white rounded-lg mt-6 bg-brand-dark"
      >
        {loading ? 'Processing...' : 'Pay now'}
      </button>
    </form>
  )
}
