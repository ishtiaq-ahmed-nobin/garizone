import { useLanguage } from '../../contexts/LanguageContext.jsx'
import { useAuth } from '../../contexts/AuthContext.jsx'
import { Navigate, Link, Outlet, useLocation } from 'react-router-dom'
import products from '../../data/products.json'

function AdminSidebar() {
  const { t } = useLanguage()
  const location = useLocation()
  const links = [
    { to: '/admin', label: t.admin.dashboard, icon: '📊' },
    { to: '/admin/products', label: t.admin.products, icon: '📦' },
    { to: '/admin/orders', label: t.admin.orders, icon: '📋' },
    { to: '/admin/users', label: t.admin.users, icon: '👥' },
    { to: '/admin/categories', label: t.admin.categories, icon: '📁' },
    { to: '/admin/reviews', label: t.admin.reviews, icon: '⭐' },
    { to: '/admin/settings', label: t.admin.settings, icon: '⚙️' },
  ]
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4 flex-shrink-0">
      <div className="flex items-center gap-2 mb-8 px-2">
        <svg viewBox="0 0 40 40" className="w-8 h-8 text-primary"><rect width="40" height="40" rx="8" fill="currentColor"/><text x="20" y="28" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold">G</text></svg>
        <span className="font-bold">Admin Panel</span>
      </div>
      <div className="flex flex-col gap-1">
        {links.map(l => (
          <Link key={l.to} to={l.to} className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${location.pathname === l.to ? 'bg-primary text-white' : 'hover:bg-gray-800'}`}>
            <span>{l.icon}</span> {l.label}
          </Link>
        ))}
      </div>
    </aside>
  )
}

export default function AdminLayout() {
  const { admin, logout } = useAuth()
  if (!admin) return <Navigate to="/account" replace />
  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      <div className="flex-1">
        <header className="bg-white shadow-sm px-6 py-3 flex items-center justify-between">
          <h1 className="font-bold text-lg">GariZone Admin</h1>
          <button onClick={logout} className="bg-red-500 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-red-600 transition cursor-pointer">Logout</button>
        </header>
        <div className="p-6">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
