import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../api/api'
import { useCart } from '../context/CartContext'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)
  const { addToCart } = useCart()

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <main className="min-h-screen flex items-center justify-center">
      <p style={{ fontFamily: 'var(--font-body)', color: 'var(--brand-steel)' }}>Loading...</p>
    </main>
  )

  if (error) return (
    <main className="min-h-screen flex items-center justify-center">
      <p style={{ color: 'var(--brand-danger)' }}>{error}</p>
    </main>
  )

  return (
    <main className="min-h-screen" style={{ background: 'var(--brand-linen)' }}>
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h1
          className="text-5xl text-center mb-4"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 300 }}
        >
          Lumière Jewelry
        </h1>
        <p
          className="text-center mb-16"
          style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', color: 'var(--brand-steel)' }}
        >
          316L Stainless · Tarnish-Free · Everyday Luxury
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden"
              style={{ border: '0.5px solid #e0d5c8' }}
            >
              <Link to={`/product/${product.id}`}>
                <div
                  className="w-full flex items-center justify-center text-5xl"
                  style={{ height: '200px', background: 'var(--brand-blush)' }}
                >
                  💎
                </div>
                <div className="p-4 pb-0">
                  <h2
                    className="text-xl mb-1"
                    style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }}
                  >
                    {product.name}
                  </h2>
                  <p className="text-sm mb-3" style={{ color: 'var(--brand-steel)' }}>
                    {product.description}
                  </p>
                </div>
              </Link>
              <div className="p-4 pt-0 flex items-center justify-between">
                <span className="text-lg font-medium">${product.price}</span>
                <button
                  onClick={() => addToCart(product)}
                  className="px-4 py-2 text-sm text-white rounded-lg"
                  style={{ background: 'var(--brand-dark)' }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
