import { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import products from '../../data/products.json'
import categories from '../../data/categories.json'

export default function AdminProducts() {
  const { t } = useLanguage()
  const [list, setList] = useState(products)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', description: '', price: '', discount_price: '', category_id: 1, stock: '', sku: '', images: [] })

  const handleSave = (e) => {
    e.preventDefault()
    if (editing) {
      setList(list.map(p => p.id === editing ? { ...p, ...form, price: Number(form.price) } : p))
    } else {
      setList([...list, { id: Date.now(), ...form, price: Number(form.price), slug: form.name.toLowerCase().replace(/\s+/g, '-'), images: ['https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400'] }])
    }
    setShowForm(false)
    setEditing(null)
    setForm({ name: '', description: '', price: '', discount_price: '', category_id: 1, stock: '', sku: '', images: [] })
  }

  const handleEdit = (p) => {
    setEditing(p.id)
    setForm({ name: p.name, description: p.description, price: String(p.price), discount_price: String(p.discount_price || ''), category_id: p.category_id, stock: String(p.stock), sku: p.sku, images: p.images })
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (window.confirm(t.admin.confirm)) setList(list.filter(p => p.id !== id))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">{t.admin.products}</h2>
        <button onClick={() => { setShowForm(true); setEditing(null); setForm({ name: '', description: '', price: '', discount_price: '', category_id: 1, stock: '', sku: '', images: [] }) }} className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary-dark transition cursor-pointer">{t.admin.add}</button>
      </div>
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-lg max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <h3 className="font-bold text-lg mb-4">{editing ? t.admin.edit : t.admin.add} Product</h3>
            <form onSubmit={handleSave} className="flex flex-col gap-3">
              <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Product Name" required className="border rounded px-3 py-2 text-sm" />
              <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Description" rows={3} className="border rounded px-3 py-2 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <input value={form.price} onChange={e => setForm({...form, price: e.target.value})} placeholder="Price" required type="number" className="border rounded px-3 py-2 text-sm" />
                <input value={form.discount_price} onChange={e => setForm({...form, discount_price: e.target.value})} placeholder="Discount Price" type="number" className="border rounded px-3 py-2 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select value={form.category_id} onChange={e => setForm({...form, category_id: Number(e.target.value)})} className="border rounded px-3 py-2 text-sm">
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <input value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} placeholder="Stock" type="number" className="border rounded px-3 py-2 text-sm" />
              </div>
              <input value={form.sku} onChange={e => setForm({...form, sku: e.target.value})} placeholder="SKU" className="border rounded px-3 py-2 text-sm" />
              <div className="flex gap-2 mt-2">
                <button type="submit" className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer">{t.admin.save}</button>
                <button type="button" onClick={() => setShowForm(false)} className="bg-gray-200 px-4 py-2 rounded-lg text-sm cursor-pointer">{t.admin.cancel}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b bg-gray-50 text-left"><th className="p-3">{t.admin.id}</th><th>Image</th><th>{t.admin.name}</th><th>{t.admin.price}</th><th>{t.admin.stock}</th><th>{t.admin.action}</th></tr></thead>
          <tbody>
            {list.map(p => (
              <tr key={p.id} className="border-b hover:bg-gray-50"><td className="p-3">{p.id}</td><td><img src={p.images?.[0]} alt="" className="w-10 h-10 object-cover rounded" /></td><td className="font-medium">{p.name}</td><td>৳{(p.discount_price || p.price).toLocaleString()}</td><td>{p.stock}</td><td className="flex gap-2"><button onClick={() => handleEdit(p)} className="text-secondary hover:underline text-xs cursor-pointer">{t.admin.edit}</button><button onClick={() => handleDelete(p.id)} className="text-red-500 hover:underline text-xs cursor-pointer">{t.admin.delete}</button></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
