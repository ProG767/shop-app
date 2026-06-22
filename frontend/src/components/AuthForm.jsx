import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Input from './Input'

export default function AuthForm({
  title,
  submitLabel,
  loadingLabel,
  errorMessage,
  apiCall,
  footerText,
  footerLinkText,
  footerLinkTo,
}) {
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
      const data = await apiCall(email, password)
      signin(data.token, data.user)
      navigate('/')
    } catch (err) {
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-white">
      <form
        onSubmit={handleSubmit}
        className="bg-brand-pale p-8 rounded-xl w-full max-w-[380px] border border-[#e0d5c8]"
      >
        <h1 className="font-display font-light text-3xl text-center mb-8">
          {title}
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
          {loading ? loadingLabel : submitLabel}
        </button>

        <p className="text-sm text-center text-brand-steel">
          {footerText}{' '}
          <Link to={footerLinkTo} className="text-brand-gold">
            {footerLinkText}
          </Link>
        </p>
      </form>
    </main>
  )
}
