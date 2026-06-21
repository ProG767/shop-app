import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, total } = useCart()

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
    <main className="min-h-screen bg-brand-linen">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="font-display font-light text-4xl mb-10">
          Your Cart
        </h1>

        <div className="flex flex-col gap-4">
          {cart.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-xl p-4 flex items-center gap-4 border border-[#e0d5c8]"
            >
              <div className="w-16 h-16 flex items-center justify-center text-3xl rounded-lg bg-brand-blush">
                💎
              </div>

              <div className="flex-1">
                <h2 className="font-display font-normal text-lg">
                  {item.name}
                </h2>
                <p className="text-sm text-brand-steel">
                  ${item.price}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 rounded-lg border border-[#d0c5b8]"
                >
                  -
                </button>
                <span className="w-6 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 rounded-lg border border-[#d0c5b8]"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-sm text-brand-danger"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between">
          <span className="font-display text-xl">
            Total
          </span>
          <span className="text-2xl font-medium">${total.toFixed(2)}</span>
        </div>

        <button className="w-full mt-6 py-3 text-white rounded-lg bg-brand-dark">
          Checkout
        </button>
      </div>
    </main>
  )
}
