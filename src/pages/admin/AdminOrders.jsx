import { useLanguage } from '../../contexts/LanguageContext.jsx'

export default function AdminOrders() {
  const { t } = useLanguage()
  const orders = [
    { id: 1, order_number: 'GZ-1719000001', user: 'Rahim Ahmed', total: 2598, payment: 'bkash', status: 'delivered' },
    { id: 2, order_number: 'GZ-1719000002', user: 'Fatima Begum', total: 4499, payment: 'card', status: 'processing' },
    { id: 3, order_number: 'GZ-1719000003', user: 'Kamal Hasan', total: 1799, payment: 'cash', status: 'pending' },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">{t.admin.orders}</h2>
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b bg-gray-50 text-left"><th className="p-3">{t.admin.id}</th><th>Order#</th><th>Customer</th><th>Total</th><th>Payment</th><th>{t.admin.status}</th></tr></thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} className="border-b hover:bg-gray-50"><td className="p-3">{o.id}</td><td className="font-medium">{o.order_number}</td><td>{o.user}</td><td>৳{o.total.toLocaleString()}</td><td className="uppercase text-xs">{o.payment}</td><td><span className={`text-xs font-semibold px-2 py-1 rounded ${o.status === 'delivered' ? 'bg-green-100 text-green-700' : o.status === 'processing' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>{o.status}</span></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
