import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../api/api'
import { useCart } from '../context/CartContext'

export default function Shop() {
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
    <main className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-4 text-center" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
        <h1 className="font-display font-light text-4xl mb-4">
          All Jewelry
        </h1>
        <p className="text-sm text-brand-steel">
          {products.length} pieces · 316L Stainless Steel
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} height="h-[320px]" />
          ))}
        </div>
      </div>
    </main>
  )
}

function ProductCard({ product, addToCart, height }) {
  return (
    <div className="group">
      <Link to={`/product/${product.id}`}>
        <div className={`w-full ${height} bg-brand-pale mb-5 overflow-hidden flex items-center justify-center transition-colors group-hover:bg-brand-blush`}>
          {/* Placeholder en attendant les vraies photos produit */}
        </div>
        <h2 className="font-display font-normal text-xl mb-2">
          {product.name}
        </h2>
        <p className="text-sm text-brand-steel mb-3">
          {product.description}
        </p>
      </Link>
      <div className="flex items-center justify-between">
        <span className="text-base">${product.price}</span>
        <button
          onClick={() => addToCart(product)}
          className="text-xs uppercase tracking-wide text-brand-dark hairline border-b border-brand-dark pb-0.5"
        >
          Add to cart
        </button>
      </div>
    </div>
  )
}
