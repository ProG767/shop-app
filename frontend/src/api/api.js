const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

const getHeaders = () => {
  const token = localStorage.getItem('token')
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  }
}

export const getProducts = async () => {
  const res = await fetch(`${BASE_URL}/products`, {
    headers: getHeaders(),
  })
  if (!res.ok) throw new Error('Failed to fetch products')
  return res.json()
}

export const getProduct = async (id) => {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    headers: getHeaders(),
  })
  if (!res.ok) throw new Error('Failed to fetch product')
  return res.json()
}

export const register = async (email, password) => {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) throw new Error('Register failed')
  return res.json()
}

export const login = async (email, password) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) throw new Error('Login failed')
  return res.json()
}

export const getMe = async () => {
  const res = await fetch(`${BASE_URL}/auth/me`, {
    headers: getHeaders(),
  })
  if (!res.ok) throw new Error('Not authenticated')
  return res.json()
}

export const createPaymentIntent = async (cart) => {
  const res = await fetch(`${BASE_URL}/checkout/create-payment-intent`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ cart }),
  })
  if (!res.ok) throw new Error('Failed to create payment intent')
  return res.json()
}

export const getMyOrders = async () => {
  const res = await fetch(`${BASE_URL}/orders/my-orders`, {
    headers: getHeaders(),
  })
  if (!res.ok) throw new Error('Failed to fetch orders')
  return res.json()
}
