import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getMyOrders } from '../api/api'

export default function Account() {
  const { user } = useAuth()
  const navigate  = useNavigate()
  const [orders, setOrders]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    getMyOrders()
      .then(setOrders)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [user])

  if (loading) return (
    <main className="min-h-screen flex items-center justify-center">
      <p style={{ color: 'var(--brand-steel)' }}>Loading...</p>
    </main>
  )

  return (
    <main className="min-h-screen" style={{ background: 'var(--brand-linen)' }}>
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1
          className="text-4xl mb-2"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 300 }}
        >
          My Account
        </h1>
        <p className="mb-10" style={{ color: 'var(--brand-steel)' }}>
          {user?.email}
        </p>

        <h2
          className="text-2xl mb-6"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }}
        >
          Order History
        </h2>

        {error && (
          <p style={{ color: 'var(--brand-danger)' }}>{error}</p>
        )}

        {orders.length === 0 ? (
          <p style={{ color: 'var(--brand-steel)' }}>No orders yet.</p>
        ) : (
          <div className="flex flex-col gap-6">
            {orders.map(order => (
              <div
                key={order.id}
                className="bg-white rounded-xl p-5"
                style={{ border: '0.5px solid #e0d5c8' }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs" style={{ color: 'var(--brand-steel)' }}>
                      Order #{order.id}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--brand-steel)' }}>
                      {new Date(order.created_at).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'long', day: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${order.total}</p>
                    <span
                      className="text-xs px-2 py-1 rounded-full"
                      style={{ background: '#e8f5e9', color: '#2e7d32' }}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex items-center justify-center text-lg rounded-lg"
                          style={{ width: '36px', height: '36px', background: 'var(--brand-blush)' }}
                        >
                          💎
                        </div>
                        <span className="text-sm" style={{ fontFamily: 'var(--font-display)' }}>
                          {item.name}
                        </span>
                      </div>
                      <span className="text-sm" style={{ color: 'var(--brand-steel)' }}>
                        x{item.quantity} · ${item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
