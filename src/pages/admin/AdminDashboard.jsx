import { useLanguage } from '../../contexts/LanguageContext.jsx'
import products from '../../data/products.json'
import orders from '../../data/orders.json'

export default function AdminDashboard() {
  const { t } = useLanguage()
  const totalRevenue = orders?.reduce((s, o) => s + o.total_amount, 0) || 0
  const stats = [
    { label: t.admin.totalProducts, value: products.length, color: 'bg-blue-500' },
    { label: t.admin.totalOrders, value: orders?.length || 12, color: 'bg-green-500' },
    { label: t.admin.totalUsers, value: 8, color: 'bg-purple-500' },
    { label: t.admin.revenue, value: `৳${totalRevenue.toLocaleString()}`, color: 'bg-orange-500' },
  ]
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">{t.admin.dashboard}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map(s => (
          <div key={s.label} className="bg-white p-6 rounded-xl shadow-sm">
            <div className={`w-12 h-12 ${s.color} rounded-lg flex items-center justify-center mb-3`}>
              <span className="text-white text-lg font-bold">{s.label[0]}</span>
            </div>
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-sm text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="font-bold mb-4">Recent Products</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b text-left"><th className="pb-3">{t.admin.id}</th><th>{t.admin.name}</th><th>{t.admin.price}</th><th>{t.admin.stock}</th><th>{t.admin.status}</th></tr></thead>
            <tbody>
              {products.slice(0, 5).map(p => (
                <tr key={p.id} className="border-b"><td className="py-3">{p.id}</td><td className="font-medium">{p.name}</td><td>৳{(p.discount_price || p.price).toLocaleString()}</td><td>{p.stock}</td><td><span className="text-green-600 bg-green-50 px-2 py-0.5 rounded text-xs font-semibold">active</span></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
