import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../api/api'
import { useAuth } from '../context/AuthContext'
import Input from '../components/Input'

export default function Register() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState(null)
  const [loading, setLoading]   = useState(false)

  const { signin } = useAuth()
  const navigate    = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const data = await register(email, password)
      signin(data.token, data.user)
      navigate('/')
    } catch (err) {
      setError('Could not create account — email may already be used')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-brand-linen">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl w-full max-w-[380px] border border-[#e0d5c8]"
      >
        <h1 className="font-display font-light text-3xl text-center mb-8">
          Create Account
        </h1>

        {error && (
          <p className="text-sm mb-4 text-center text-brand-danger">
            {error}
          </p>
        )}

        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 text-white rounded-lg mb-4 mt-2 bg-brand-dark"
        >
          {loading ? 'Creating account...' : 'Create Account'}
        </button>

        <p className="text-sm text-center text-brand-steel">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-gold">
            Sign in
          </Link>
        </p>
      </form>
    </main>
  )
}
