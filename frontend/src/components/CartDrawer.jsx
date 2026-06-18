import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function CartDrawer() {
  const { cart, removeFromCart, updateQuantity, total, isOpen, closeCart } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    closeCart()
    navigate('/checkout')
  }

  return (
    <>
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-black transition-opacity z-40"
        style={{
          opacity: isOpen ? 0.4 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
        }}
      />

      <aside
        className="fixed top-0 right-0 h-full bg-white z-50 flex flex-col transition-transform"
        style={{
          width: '380px',
          maxWidth: '90vw',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        }}
      >
        <div
          className="flex items-center justify-between p-5"
          style={{ borderBottom: '0.5px solid #e0d5c8' }}
        >
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }} className="text-xl">
            Your Cart
          </h2>
          <button onClick={closeCart} className="text-2xl leading-none">×</button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p style={{ color: 'var(--brand-steel)' }}>Your cart is empty</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
            {cart.map(item => (
              <div key={item.id} className="flex items-center gap-3">
                <div
                  className="flex items-center justify-center text-2xl rounded-lg"
                  style={{ width: '56px', height: '56px', background: 'var(--brand-blush)' }}
                >
                  💎
                </div>

                <div className="flex-1">
                  <p className="text-sm" style={{ fontFamily: 'var(--font-display)' }}>{item.name}</p>
                  <p className="text-xs" style={{ color: 'var(--brand-steel)' }}>${item.price}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 text-xs rounded"
                      style={{ border: '0.5px solid #d0c5b8' }}
                    >
                      -
                    </button>
                    <span className="text-xs w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 text-xs rounded"
                      style={{ border: '0.5px solid #d0c5b8' }}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-xs"
                  style={{ color: 'var(--brand-danger)' }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {cart.length > 0 && (
          <div className="p-5" style={{ borderTop: '0.5px solid #e0d5c8' }}>
            <div className="flex items-center justify-between mb-4">
              <span style={{ fontFamily: 'var(--font-display)' }}>Total</span>
              <span className="text-lg font-medium">${total.toFixed(2)}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full py-3 text-white rounded-lg"
              style={{ background: 'var(--brand-dark)' }}
            >
              Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
