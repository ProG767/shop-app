import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProduct } from '../api/api'
import { useCart } from '../context/CartContext'

export default function Product() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)
  const { addToCart } = useCart()

  useEffect(() => {
    getProduct(id)
      .then(setProduct)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return (
    <main className="min-h-screen flex items-center justify-center">
      <p className="text-brand-steel">Loading...</p>
    </main>
  )

  if (error || !product) return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <p className="text-brand-danger">Product not found</p>
      <Link to="/" className="text-sm underline text-brand-gold">
        Back to shop
      </Link>
    </main>
  )

  return (
    <main className="min-h-screen bg-brand-linen">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link to="/" className="text-sm inline-block mb-8 text-brand-steel">
          ← Back to shop
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="h-[400px] flex items-center justify-center text-8xl rounded-xl bg-brand-blush">
            💎
          </div>

          <div>
            <span className="text-xs uppercase tracking-wide text-brand-gold">
              {product.category}
            </span>

            <h1 className="font-display font-light text-4xl mt-2 mb-4">
              {product.name}
            </h1>

            <p className="text-2xl mb-6">${product.price}</p>

            <p className="mb-8 leading-relaxed text-brand-steel">
              {product.description}
            </p>

            <p className={`text-sm mb-6 ${product.stock > 0 ? 'text-green-700' : 'text-brand-danger'}`}>
              {product.stock > 0 ? `In stock (${product.stock} available)` : 'Out of stock'}
            </p>

            <button
              onClick={() => addToCart(product)}
              disabled={product.stock === 0}
              className="w-full py-4 text-white rounded-lg bg-brand-dark"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
