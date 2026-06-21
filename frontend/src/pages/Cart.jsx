import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, total } = useCart()
  const navigate = useNavigate()

  if (cart.length === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-brand-steel">Your cart is empty</p>
        <Link to="/" className="text-sm underline text-brand-gold">
          Continue shopping
        </Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 pt-12 pb-24">
        <h1 className="font-display font-light text-3xl mb-8">
          Your Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Liste des articles — colonne large */}
          <div className="lg:col-span-2">
            <div className="bg-brand-pale border border-[#e0d5c8] rounded-lg overflow-hidden">
              {cart.map((item, idx) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-4 p-4 ${idx !== cart.length - 1 ? 'border-b border-[#e0d5c8]' : ''}`}
                >
                  <div className="w-16 h-16 rounded-lg bg-brand-pale flex-shrink-0" />

                  <div className="flex-1">
                    <h2 className="font-display font-normal text-base">
                      {item.name}
                    </h2>
                    <p className="text-sm text-brand-steel">
                      ${item.price}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 text-sm rounded border border-[#d0c5b8]"
                    >
                      -
                    </button>
                    <span className="w-6 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 text-sm rounded border border-[#d0c5b8]"
                    >
                      +
                    </button>
                  </div>

                  <span className="text-sm font-medium w-16 text-right">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-brand-danger"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Résumé — colonne étroite, sticky */}
          <div>
            <div className="bg-brand-pale border border-[#e0d5c8] rounded-lg p-5 h-fit">
              <h2 className="font-display font-normal text-lg mb-4">
                Order Summary
              </h2>

              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-brand-steel">Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm mb-4">
                <span className="text-brand-steel">Shipping</span>
                <span className="text-green-700">Free</span>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#e0d5c8] mb-4">
                <span className="font-medium">Total</span>
                <span className="text-lg font-medium">${total.toFixed(2)}</span>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-3 text-white rounded-lg bg-brand-dark"
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
