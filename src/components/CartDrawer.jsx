import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'

export default function CartDrawer() {
  const { items, removeItem, updateQty, subtotal, isOpen, closeCart } = useCart()
  const { t } = useLanguage()

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-50" onClick={closeCart} />}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold">{t.cart.title} ({items.length})</h2>
          <button onClick={closeCart} className="p-2 hover:bg-gray-100 rounded cursor-pointer">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4" style={{ height: 'calc(100% - 180px)' }}>
          {items.length === 0 ? (
            <div className="text-center py-12 text-gray-500">{t.cart.empty}</div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map(item => (
                <div key={item.id} className="flex gap-3 border-b pb-3">
                  <img src={item.images?.[0]} alt={item.name} className="w-20 h-20 object-cover rounded" onError={(e) => { e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="%23f3f4f6"><rect width="80" height="80"/><text x="40" y="48" text-anchor="middle" font-size="24" fill="%239ca3af">🧸</text></svg>' }} />
                  <div className="flex-1">
                    <h3 className="font-medium text-sm">{item.name}</h3>
                    <p className="text-primary font-bold">৳{(item.discount_price || item.price).toLocaleString()}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-7 h-7 border rounded flex items-center justify-center hover:bg-gray-100 cursor-pointer">-</button>
                      <span className="w-8 text-center text-sm">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-7 h-7 border rounded flex items-center justify-center hover:bg-gray-100 cursor-pointer">+</button>
                      <button onClick={() => removeItem(item.id)} className="ml-auto text-red-500 text-sm hover:text-red-700 cursor-pointer">{t.cart.remove}</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="absolute bottom-0 left-0 right-0 border-t bg-white p-4">
          <div className="flex justify-between mb-3">
            <span className="font-semibold">{t.cart.subtotal}:</span>
            <span className="font-bold text-lg">৳{subtotal.toLocaleString()}</span>
          </div>
          <Link to="/checkout" onClick={closeCart} className="block w-full bg-primary text-white text-center py-3 rounded-lg font-semibold hover:bg-primary-dark transition">
            {t.cart.checkout}
          </Link>
        </div>
      </div>
    </>
  )
}
