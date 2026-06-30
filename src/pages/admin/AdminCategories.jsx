import { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'

export default function AdminCategories() {
  const { t } = useLanguage()
  const [cats, setCats] = useState([
    { id: 1, name: 'Educational Toys', slug: 'educational-toys', status: 'active' },
    { id: 2, name: 'Action Figures', slug: 'action-figures', status: 'active' },
    { id: 3, name: 'Dolls & Playsets', slug: 'dolls-playsets', status: 'active' },
  ])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '' })

  const handleAdd = (e) => {
    e.preventDefault()
    if (!form.name) return
    setCats([...cats, { id: Date.now(), name: form.name, slug: form.name.toLowerCase().replace(/\s+/g, '-'), status: 'active' }])
    setForm({ name: '' })
    setShowForm(false)
  }

  const handleDelete = (id) => {
    if (window.confirm(t.admin.confirm)) setCats(cats.filter(c => c.id !== id))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">{t.admin.categories}</h2>
        <button onClick={() => setShowForm(true)} className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer">{t.admin.add}</button>
      </div>
      {showForm && (
        <form onSubmit={handleAdd} className="flex gap-2 mb-4">
          <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Category Name" required className="border rounded px-3 py-2 text-sm flex-1" />
          <button type="submit" className="bg-primary text-white px-4 py-2 rounded-lg text-sm cursor-pointer">{t.admin.save}</button>
          <button type="button" onClick={() => setShowForm(false)} className="bg-gray-200 px-4 py-2 rounded-lg text-sm cursor-pointer">{t.admin.cancel}</button>
        </form>
      )}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b bg-gray-50 text-left"><th className="p-3">{t.admin.id}</th><th>{t.admin.name}</th><th>Slug</th><th>{t.admin.status}</th><th>{t.admin.action}</th></tr></thead>
          <tbody>
            {cats.map(c => (
              <tr key={c.id} className="border-b hover:bg-gray-50"><td className="p-3">{c.id}</td><td className="font-medium">{c.name}</td><td className="text-gray-500">{c.slug}</td><td><span className="text-green-600 bg-green-50 px-2 py-0.5 rounded text-xs font-semibold">{c.status}</span></td><td><button onClick={() => handleDelete(c.id)} className="text-red-500 hover:underline text-xs cursor-pointer">{t.admin.delete}</button></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
