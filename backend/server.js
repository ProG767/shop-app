require('dotenv').config()
const express = require('express')
const cors    = require('cors')

const productsRouter = require('./routes/products')
const authRouter     = require('./routes/auth')

const app  = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/api/products', productsRouter)
app.use('/api/auth', authRouter)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
