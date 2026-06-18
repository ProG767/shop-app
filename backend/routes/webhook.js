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
    const rawUserId = paymentIntent.metadata.user_id
    const userId = rawUserId && rawUserId !== '' ? parseInt(rawUserId) : null

    try {
      const orderResult = await pool.query(
        `INSERT INTO orders (stripe_payment_id, status, total, user_id)
         VALUES ($1, 'paid', $2, $3)
         ON CONFLICT (stripe_payment_id) DO NOTHING
         RETURNING id`,
        [paymentIntent.id, paymentIntent.amount / 100, userId]
      )

      if (orderResult.rows.length > 0) {
        const orderId = orderResult.rows[0].id
        const cart = JSON.parse(paymentIntent.metadata.cart || '[]')

        for (const item of cart) {
          await pool.query(
            `INSERT INTO order_items (order_id, product_id, quantity, price)
             VALUES ($1, $2, $3, $4)`,
            [orderId, item.id, item.qty, item.price]
          )
        }

        console.log('Order + items saved:', paymentIntent.id, '| user_id:', userId)
      } else {
        console.log('Duplicate webhook event ignored:', paymentIntent.id)
      }
    } catch (err) {
      console.error('Failed to save order:', err)
    }
  }

  res.json({ received: true })
})

module.exports = router
