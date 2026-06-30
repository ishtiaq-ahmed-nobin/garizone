import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import { useCart } from '../contexts/CartContext.jsx'
import { useAuth } from '../contexts/AuthContext.jsx'
import { Link } from 'react-router-dom'

export default function Checkout() {
  const { t } = useLanguage()
  const { items, subtotal, clearCart } = useCart()
  const { user } = useAuth()
  const [payment, setPayment] = useState('cash')
  const [placed, setPlaced] = useState(false)
  const [orderNum, setOrderNum] = useState('')
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', address: '', city: 'Dhaka', zip: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const num = 'GZ-' + Date.now()
    setOrderNum(num)
    setPlaced(true)
    clearCart()
  }

  if (placed) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
        </div>
        <h1 className="text-2xl font-bold mb-2">{t.checkout.orderSuccess}</h1>
        <p className="text-gray-600 mb-1">{t.checkout.orderNumber}: <strong>{orderNum}</strong></p>
        <p className="text-gray-500 text-sm mb-6">Payment: {payment.toUpperCase()}</p>
        <Link to="/shop" className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition">{t.cart.continue}</Link>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 mb-4">{t.cart.empty}</p>
        <Link to="/shop" className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition">{t.cart.continue}</Link>
      </div>
    )
  }

  const payments = [
    { id: 'bkash', label: t.checkout.bkash, icon: '💳' },
    { id: 'nagad', label: t.checkout.nagad, icon: '💳' },
    { id: 'card', label: t.checkout.card, icon: '💳' },
    { id: 'sheba', label: t.checkout.sheba, icon: '💳' },
    { id: 'cash', label: t.checkout.cash, icon: '💵' },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">{t.checkout.title}</h1>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-4">{t.checkout.shipping}</h2>
            <div className="flex flex-col gap-4">
              <input name="name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder={t.checkout.name} required className="border rounded-lg px-4 py-3" />
              <input name="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder={t.checkout.email} required type="email" className="border rounded-lg px-4 py-3" />
              <input name="phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder={t.checkout.phone} required className="border rounded-lg px-4 py-3" />
              <textarea name="address" value={form.address} onChange={e => setForm({...form, address: e.target.value})} placeholder={t.checkout.address} required rows={3} className="border rounded-lg px-4 py-3" />
              <div className="grid grid-cols-2 gap-3">
                <input name="city" value={form.city} onChange={e => setForm({...form, city: e.target.value})} placeholder={t.checkout.city} required className="border rounded-lg px-4 py-3" />
                <input name="zip" value={form.zip} onChange={e => setForm({...form, zip: e.target.value})} placeholder={t.checkout.zip} className="border rounded-lg px-4 py-3" />
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-4">{t.checkout.payment}</h2>
            <div className="flex flex-col gap-2 mb-6">
              {payments.map(p => (
                <label key={p.id} className={`flex items-center gap-3 border rounded-lg p-4 cursor-pointer hover:border-primary transition ${payment === p.id ? 'border-primary bg-primary/5' : ''}`}>
                  <input type="radio" name="payment" value={p.id} checked={payment === p.id} onChange={e => setPayment(e.target.value)} className="accent-primary" />
                  <span>{p.icon}</span>
                  <span className="font-medium">{p.label}</span>
                </label>
              ))}
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between mb-2"><span>{t.cart.subtotal} ({items.length} items)</span><span>৳{subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between text-lg font-bold border-t pt-2"><span>{t.cart.total}</span><span>৳{subtotal.toLocaleString()}</span></div>
            </div>
            <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-semibold text-lg hover:bg-primary-dark transition mt-4 cursor-pointer">
              {t.checkout.placeOrder}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
