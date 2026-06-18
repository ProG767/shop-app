const express = require('express')
const router  = express.Router()
const pool    = require('../db/client')
const auth    = require('../middleware/auth')

router.get('/my-orders', auth, async (req, res) => {
  try {
    const orders = await pool.query(
      `SELECT 
        o.id,
        o.status,
        o.total,
        o.created_at,
        json_agg(
          json_build_object(
            'product_id', oi.product_id,
            'name',       p.name,
            'quantity',   oi.quantity,
            'price',      oi.price
          )
        ) AS items
      FROM orders o
      JOIN order_items oi ON oi.order_id = o.id
      JOIN products p     ON p.id = oi.product_id
      WHERE o.user_id = $1
      GROUP BY o.id
      ORDER BY o.created_at DESC`,
      [req.user.id]
    )

    res.json(orders.rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

module.exports = router
