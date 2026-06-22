import { useState } from 'react'
import { Link } from 'react-router-dom'

const categories = [
  { label: 'Rings', path: '/shop?category=rings' },
  { label: 'Bracelets', path: '/shop?category=bracelets' },
  { label: 'Necklaces', path: '/shop?category=necklaces' },
  { label: 'New', path: '/shop' },
]

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Bouton burger — visible uniquement sur mobile/tablette */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden"
        aria-label="Open menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-brand-dark">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* Overlay sombre */}
      <div
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 bg-black transition-opacity z-40"
        style={{
          opacity: isOpen ? 0.4 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
        }}
      />

      {/* Panneau latéral */}
      <aside
        className="fixed top-0 left-0 h-full w-[320px] max-w-[85vw] bg-white z-50 flex flex-col transition-transform"
        style={{ transform: isOpen ? 'translateX(0)' : 'translateX(-100%)' }}
      >
        <div className="flex items-center justify-between p-5 border-b border-[#e0d5c8]">
          <span className="font-display font-light text-xl">Menu</span>
          <button onClick={() => setIsOpen(false)} className="text-2xl leading-none">×</button>
        </div>

        <nav className="flex flex-col p-5 gap-4">
          {categories.map(cat => (
            <Link
              key={cat.label}
              to={cat.path}
              onClick={() => setIsOpen(false)}
              className="text-base text-brand-dark"
            >
              {cat.label}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  )
}
