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
      <p className="text-brand-steel">Loading...</p>
    </main>
  )

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 pt-12 pb-4">
        <h1 className="font-display font-light text-3xl mb-1">
          My Account
        </h1>
        <p className="text-sm text-brand-steel">
          {user?.email}
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 pb-24">
        <h2 className="font-display font-light text-xl mb-4 mt-8">
          Order History
        </h2>

        {error && (
          <p className="text-brand-danger">{error}</p>
        )}

        {orders.length === 0 ? (
          <p className="text-brand-steel">No orders yet.</p>
        ) : (
          <div className="border border-[#e0d5c8] rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-brand-pale border-b border-[#e0d5c8]">
                  <th className="text-left font-medium text-brand-steel px-4 py-3">Order</th>
                  <th className="text-left font-medium text-brand-steel px-4 py-3">Date</th>
                  <th className="text-left font-medium text-brand-steel px-4 py-3">Items</th>
                  <th className="text-right font-medium text-brand-steel px-4 py-3">Total</th>
                  <th className="text-right font-medium text-brand-steel px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, idx) => (
                  <tr
                    key={order.id}
                    className={idx !== orders.length - 1 ? 'border-b border-[#e0d5c8]' : ''}
                  >
                    <td className="px-4 py-4 font-medium">#{order.id}</td>
                    <td className="px-4 py-4 text-brand-steel">
                      {new Date(order.created_at).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'short', day: 'numeric'
                      })}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col gap-1">
                        {order.items.map((item, i) => (
                          <span key={i} className="text-brand-steel">
                            {item.name} <span className="text-brand-dark">x{item.quantity}</span>
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right font-medium">${order.total}</td>
                    <td className="px-4 py-4 text-right">
                      <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}
