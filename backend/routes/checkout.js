const express      = require('express')
const router       = express.Router()
const Stripe       = require('stripe')
const stripe       = Stripe(process.env.STRIPE_SECRET_KEY)
const authOptional = require('../middleware/authOptional')

router.post('/create-payment-intent', authOptional, async (req, res) => {
  try {
    const { cart } = req.body

    if (!cart || cart.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' })
    }

    const amount = cart.reduce(
      (sum, item) => sum + Math.round(item.price * 100) * item.quantity,
      0
    )

    const cartSummary = cart.map(item => ({
      id: item.id,
      qty: item.quantity,
      price: item.price,
    }))

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
      automatic_payment_methods: { enabled: true },
      metadata: {
        cart:    JSON.stringify(cartSummary),
        user_id: req.user ? String(req.user.id) : '',
      },
    })

    res.json({ clientSecret: paymentIntent.client_secret })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Payment intent creation failed' })
  }
})

module.exports = router
