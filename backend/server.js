require('dotenv').config()
const express = require('express')
const cors    = require('cors')

const webhookRouter  = require('./routes/webhook')
const productsRouter = require('./routes/products')
const authRouter     = require('./routes/auth')
const checkoutRouter = require('./routes/checkout')
const ordersRouter   = require('./routes/orders')

const app  = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use('/api/webhook', webhookRouter)
app.use(express.json())

app.use('/api/products', productsRouter)
app.use('/api/auth', authRouter)
app.use('/api/checkout', checkoutRouter)
app.use('/api/orders', ordersRouter)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
