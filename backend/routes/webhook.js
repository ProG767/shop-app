const express = require('express')
const router  = express.Router()
const Stripe  = require('stripe')
const stripe  = Stripe(process.env.STRIPE_SECRET_KEY)
const pool    = require('../db/client')
const { sendOrderConfirmation } = require('../emails/orderConfirmation')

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
    const receiptEmail = paymentIntent.receipt_email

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

        // Insère chaque produit acheté dans order_items
        for (const item of cart) {
          await pool.query(
            `INSERT INTO order_items (order_id, product_id, quantity, price)
             VALUES ($1, $2, $3, $4)`,
            [orderId, item.id, item.qty, item.price]
          )
        }

        console.log('Order + items saved:', paymentIntent.id, '| user_id:', userId)

        // Récupère les vrais noms de produits depuis la base,
        // car le panier en metadata ne contient que les id (limite de taille Stripe)
        const productIds = cart.map(item => item.id)
        const productsResult = await pool.query(
          'SELECT id, name FROM products WHERE id = ANY($1)',
          [productIds]
        )
        const namesById = {}
        productsResult.rows.forEach(p => { namesById[p.id] = p.name })

        const itemsWithNames = cart.map(item => ({
          name: namesById[item.id] || `Product #${item.id}`,
          qty: item.qty,
          price: item.price,
        }))

        let emailTo = receiptEmail
        if (userId) {
          const userResult = await pool.query('SELECT email FROM users WHERE id = $1', [userId])
          if (userResult.rows.length > 0) emailTo = userResult.rows[0].email
        }

        if (emailTo) {
          await sendOrderConfirmation({
            to: emailTo,
            orderId,
            items: itemsWithNames,
            total: paymentIntent.amount / 100,
          })
          console.log('Confirmation email sent to:', emailTo)
        } else {
          console.log('No email available — confirmation not sent')
        }
      } else {
        console.log('Duplicate webhook event ignored:', paymentIntent.id)
      }
    } catch (err) {
      console.error('Failed to save order or send email:', err)
    }
  }

  res.json({ received: true })
})

module.exports = router
