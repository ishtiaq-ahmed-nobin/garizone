import { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'

export default function AdminReviews() {
  const { t } = useLanguage()
  const [reviews, setReviews] = useState([
    { id: 1, user: 'Sarah M.', product: 'Lego Classic Creative Bricks', rating: 5, comment: 'Great product!', status: 'approved' },
    { id: 2, user: 'Ahmed K.', product: 'Lego Classic Creative Bricks', rating: 4, comment: 'Good quality.', status: 'pending' },
    { id: 3, user: 'Rahim H.', product: 'Hot Wheels Track Sets', rating: 5, comment: 'Awesome!', status: 'approved' },
  ])

  const toggleStatus = (id) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, status: r.status === 'approved' ? 'pending' : 'approved' } : r))
  }

  const handleDelete = (id) => {
    if (window.confirm(t.admin.confirm)) setReviews(reviews.filter(r => r.id !== id))
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">{t.admin.reviews}</h2>
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b bg-gray-50 text-left"><th className="p-3">{t.admin.id}</th><th>User</th><th>Product</th><th>Rating</th><th>{t.admin.status}</th><th>{t.admin.action}</th></tr></thead>
          <tbody>
            {reviews.map(r => (
              <tr key={r.id} className="border-b hover:bg-gray-50"><td className="p-3">{r.id}</td><td className="font-medium">{r.user}</td><td>{r.product}</td><td>{'⭐'.repeat(r.rating)}</td><td><button onClick={() => toggleStatus(r.id)} className={`text-xs font-semibold px-2 py-1 rounded cursor-pointer ${r.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{r.status}</button></td><td><button onClick={() => handleDelete(r.id)} className="text-red-500 hover:underline text-xs cursor-pointer">{t.admin.delete}</button></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
