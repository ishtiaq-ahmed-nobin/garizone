import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const { t } = useLanguage()
  const price = product.discount_price || product.price
  const hasDiscount = product.discount_price && product.discount_price < product.price

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100">
      <Link to={`/product/${product.slug}`} className="block relative overflow-hidden">
        <img
          src={product.images?.[0]}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => { e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="%23f3f4f6"><rect width="200" height="200"/><text x="100" y="110" text-anchor="middle" font-size="40" fill="%239ca3af">🧸</text></svg>' }}
        />
        {hasDiscount && (
          <span className="absolute top-2 left-2 bg-accent text-white text-xs font-bold px-2 py-1 rounded">
            -{Math.round((1 - product.discount_price / product.price) * 100)}%
          </span>
        )}
        {product.new_arrival && (
          <span className="absolute top-2 right-2 bg-secondary text-white text-xs font-bold px-2 py-1 rounded">New</span>
        )}
      </Link>
      <div className="p-4">
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-semibold text-gray-800 group-hover:text-primary transition line-clamp-2">{product.name}</h3>
        </Link>
        <p className="text-xs text-gray-500 mt-1">{product.short_description}</p>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg font-bold text-primary">৳{price.toLocaleString()}</span>
          {hasDiscount && <span className="text-sm text-gray-400 line-through">৳{product.price.toLocaleString()}</span>}
        </div>
        <button
          onClick={() => addItem(product)}
          className="mt-3 w-full bg-primary text-white py-2 rounded-lg text-sm font-semibold hover:bg-primary-dark transition cursor-pointer"
        >
          {t.shop.addToCart}
        </button>
      </div>
    </div>
  )
}
