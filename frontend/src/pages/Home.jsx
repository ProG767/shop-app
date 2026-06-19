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
      <p className="font-body text-brand-steel">Loading...</p>
    </main>
  )

  if (error) return (
    <main className="min-h-screen flex items-center justify-center">
      <p className="text-brand-danger">{error}</p>
    </main>
  )

  return (
    <main className="min-h-screen bg-brand-linen">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h1 className="font-display font-light text-5xl text-center mb-4">
          Lumière Jewelry
        </h1>
        <p className="font-display italic text-brand-steel text-center mb-16">
          316L Stainless · Tarnish-Free · Everyday Luxury
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden border border-[#e0d5c8]"
            >
              <Link to={`/product/${product.id}`}>
                <div className="w-full h-[200px] flex items-center justify-center text-5xl bg-brand-blush">
                  💎
                </div>
                <div className="p-4 pb-0">
                  <h2 className="font-display font-normal text-xl mb-1">
                    {product.name}
                  </h2>
                  <p className="text-sm text-brand-steel mb-3">
                    {product.description}
                  </p>
                </div>
              </Link>
              <div className="p-4 pt-0 flex items-center justify-between">
                <span className="text-lg font-medium">${product.price}</span>
                <button
                  onClick={() => addToCart(product)}
                  className="px-4 py-2 text-sm text-white rounded-lg bg-brand-dark"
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
