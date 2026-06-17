import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'

export default function App() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <Outlet />
    </>
  )
}
