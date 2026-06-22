import AuthForm from '../components/AuthForm'
import { login } from '../api/api'

export default function Login() {
  return (
    <AuthForm
      title="Sign In"
      submitLabel="Sign In"
      loadingLabel="Signing in..."
      errorMessage="Invalid email or password"
      apiCall={login}
      footerText="No account?"
      footerLinkText="Create one"
      footerLinkTo="/register"
    />
  )
}
