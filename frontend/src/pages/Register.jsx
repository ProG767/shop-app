import AuthForm from '../components/AuthForm'
import { register } from '../api/api'

export default function Register() {
  return (
    <AuthForm
      title="Create Account"
      submitLabel="Create Account"
      loadingLabel="Creating account..."
      errorMessage="Could not create account — email may already be used"
      apiCall={register}
      footerText="Already have an account?"
      footerLinkText="Sign in"
      footerLinkTo="/login"
    />
  )
}
