import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import App from './App'

const Home            = lazy(() => import('./pages/Home'))
const Shop             = lazy(() => import('./pages/Shop'))
const Cart            = lazy(() => import('./pages/Cart'))
const Login           = lazy(() => import('./pages/Login'))
const Register        = lazy(() => import('./pages/Register'))
const Product         = lazy(() => import('./pages/Product'))
const Checkout        = lazy(() => import('./pages/Checkout'))
const CheckoutSuccess = lazy(() => import('./pages/CheckoutSuccess'))
const Account         = lazy(() => import('./pages/Account'))

const withSuspense = (Component) => (
  <Suspense fallback={<PageLoader />}>
    <Component />
  </Suspense>
)

function PageLoader() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <p style={{ color: 'var(--brand-steel)' }}>Loading...</p>
    </main>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: withSuspense(Home) },
      { path: 'shop', element: withSuspense(Shop) },
      { path: 'cart', element: withSuspense(Cart) },
      { path: 'login', element: withSuspense(Login) },
      { path: 'register', element: withSuspense(Register) },
      { path: 'product/:id', element: withSuspense(Product) },
      { path: 'checkout', element: withSuspense(Checkout) },
      { path: 'checkout/success', element: withSuspense(CheckoutSuccess) },
      { path: 'account', element: withSuspense(Account) },
    ]
  }
])

export default router
