const express = require('express')
const router  = express.Router()
const Stripe  = require('stripe')
const stripe  = Stripe(process.env.STRIPE_SECRET_KEY)
const pool    = require('../db/client')

router.post('/', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature']
  let event

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET)
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message)
    return res.status(400).send(`Webhook Error: ${err.message}`)
  }

  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object

    try {
      await pool.query(
        `INSERT INTO orders (stripe_payment_id, status, total)
         VALUES ($1, 'paid', $2)
         ON CONFLICT (stripe_payment_id) DO NOTHING`,
        [paymentIntent.id, paymentIntent.amount / 100]
      )
      console.log('Order saved:', paymentIntent.id)
    } catch (err) {
      console.error('Failed to save order:', err)
    }
  }

  res.json({ received: true })
})

module.exports = router
