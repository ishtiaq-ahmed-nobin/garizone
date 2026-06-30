import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import { useCart } from '../contexts/CartContext.jsx'
import { useAuth } from '../contexts/AuthContext.jsx'

export default function Navbar() {
  const { lang, setLang, t } = useLanguage()
  const { items, toggleCart } = useCart()
  const { user, admin } = useAuth()
  const count = items.reduce((s, i) => s + i.qty, 0)

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <svg viewBox="0 0 40 40" className="w-8 h-8 text-primary">
              <rect width="40" height="40" rx="8" fill="currentColor"/>
              <text x="20" y="28" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold">G</text>
            </svg>
            <span className="text-xl font-bold text-gray-800">GariZone <span className="text-primary">Kids</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-600 hover:text-primary font-medium transition">{t.nav.home}</Link>
            <Link to="/shop" className="text-gray-600 hover:text-primary font-medium transition">{t.nav.shop}</Link>
            <Link to="/about" className="text-gray-600 hover:text-primary font-medium transition">{t.nav.about}</Link>
            <Link to="/contact" className="text-gray-600 hover:text-primary font-medium transition">{t.nav.contact}</Link>
            <Link to="/account" className="text-gray-600 hover:text-primary font-medium transition">{t.nav.account}</Link>
            {admin && <Link to="/admin" className="text-primary font-bold hover:text-primary-dark transition">Admin Panel</Link>}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setLang(lang === 'en' ? 'bn' : 'en')} className="px-2 py-1 text-sm border rounded hover:bg-gray-100 cursor-pointer">
              {lang === 'en' ? 'বাংলা' : 'English'}
            </button>
            <button onClick={toggleCart} className="relative p-2 hover:bg-gray-100 rounded cursor-pointer">
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">{count}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
