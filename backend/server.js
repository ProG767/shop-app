require('dotenv').config()
const express = require('express')
const cors    = require('cors')

const webhookRouter  = require('./routes/webhook')
const productsRouter = require('./routes/products')
const authRouter     = require('./routes/auth')
const checkoutRouter = require('./routes/checkout')

const app  = express()
const PORT = process.env.PORT || 3001

app.use(cors())

// IMPORTANT : webhook avant express.json() pour garder le corps brut
app.use('/api/webhook', webhookRouter)

app.use(express.json())

app.use('/api/products', productsRouter)
app.use('/api/auth', authRouter)
app.use('/api/checkout', checkoutRouter)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
