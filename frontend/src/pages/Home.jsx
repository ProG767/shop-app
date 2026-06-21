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

  // Home affiche un nombre fixe et harmonieux — 2 featured + 4 standard (multiple de 2 colonnes)
  const featured = products.slice(0, 2)
  const rest     = products.slice(2, 5)

  return (
    <main className="min-h-screen bg-white">

      {/* Hero — bannière immersive en premier */}
      <div className="relative w-full h-[70vh] overflow-hidden bg-brand-blush">
        <div className="absolute inset-0 animate-slow-zoom bg-gradient-to-br from-brand-blush to-brand-linen" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display font-light text-5xl mb-4 text-brand-dark">
              Crafted to last forever
            </h1>
            <p className="text-sm text-brand-steel">
              316L Stainless · Tarnish-Free · Everyday Luxury
            </p>
          </div>
        </div>
      </div>

      {/* Grille 2 produits */}
      {featured.length > 0 && (
        <div className="max-w-6xl mx-auto px-4 py-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} height="h-[600px]" />
            ))}
          </div>
        </div>
      )}

      {/* Bande immersive */}
      <div className="relative w-full h-[55vh] overflow-hidden bg-brand-linen">
        <div className="absolute inset-0 animate-slow-zoom bg-gradient-to-br from-brand-linen to-brand-blush" />
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="font-display italic text-2xl text-brand-dark">
            Everyday luxury, made to last
          </p>
        </div>
      </div>

      {/* Bloc texte SEO */}
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h2 className="font-display font-light text-3xl mb-6 text-center">
          Pensé pour durer
        </h2>
        <p className="text-sm text-brand-steel leading-relaxed text-center">
          Contrairement aux bijoux plaqués classiques, l'acier 316L ne ternit pas,
          ne s'oxyde pas et conserve son éclat des années durant — la promesse
          d'un bijou que l'on porte sans y penser, jour après jour.
        </p>
      </div>

      {/* Grille standard — toujours un nombre fixe (4 produits max) */}
      {rest.length > 0 && (
        <div className="max-w-6xl mx-auto px-4 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map(product => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} height="h-[320px]" />
            ))}
          </div>
        </div>
      )}

      {/* Lien vers le catalogue complet */}
      <div className="text-center pb-24">
        <Link
          to="/shop"
          className="text-xs uppercase tracking-wide text-brand-dark hairline border-b border-brand-dark pb-0.5"
        >
          Shop all
        </Link>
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
