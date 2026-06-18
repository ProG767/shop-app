import { useState } from 'react'
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

export default function CheckoutForm() {
  const stripe   = useStripe()
  const elements = useElements()
  const { clearCart } = useCart()
  const navigate = useNavigate()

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
        return_url: 'http://localhost:5173/checkout/success',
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
      <PaymentElement />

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
