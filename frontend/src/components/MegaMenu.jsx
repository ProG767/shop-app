import { Link } from 'react-router-dom'

const categories = [
  { label: 'Rings', path: '/shop?category=rings' },
  { label: 'Bracelets', path: '/shop?category=bracelets' },
  { label: 'Necklaces', path: '/shop?category=necklaces' },
  { label: 'New', path: '/shop' },
]

export default function MegaMenu() {
  return (
    <div className="hidden md:flex items-center gap-8">
      {categories.map(cat => (
        <div key={cat.label} className="group relative">
          <Link
            to={cat.path}
            className="font-display text-xl text-brand-dark py-2 inline-block"
          >
            {cat.label}
          </Link>

          {/* Dropdown — large et aéré, façon Tiffany */}
          <div className="absolute left-1/2 -translate-x-1/2 top-full hidden group-hover:flex bg-white border border-[#e0d5c8] shadow-lg w-[900px] p-12 gap-16 z-40">
            <div className="flex-1">
              <p className="text-xs uppercase tracking-wide text-brand-steel mb-4">
                Collections
              </p>
              <ul className="flex flex-col gap-3">
                <li><Link to={cat.path} className="font-display text-lg text-brand-dark hover:text-brand-gold">All {cat.label}</Link></li>
                <li><Link to={cat.path} className="font-display text-lg text-brand-dark hover:text-brand-gold">Best Sellers</Link></li>
                <li><Link to={cat.path} className="font-display text-lg text-brand-dark hover:text-brand-gold">New Arrivals</Link></li>
              </ul>
            </div>

            <div className="flex-1">
              <p className="text-xs uppercase tracking-wide text-brand-steel mb-4">
                Materials
              </p>
              <ul className="flex flex-col gap-3">
                <li><Link to={cat.path} className="font-display text-lg text-brand-dark hover:text-brand-gold">316L Steel</Link></li>
                <li><Link to={cat.path} className="font-display text-lg text-brand-dark hover:text-brand-gold">Gold Finish</Link></li>
              </ul>
            </div>

            <div className="w-64 h-64 bg-brand-pale rounded-lg flex-shrink-0" />
          </div>
        </div>
      ))}
    </div>
  )
}
