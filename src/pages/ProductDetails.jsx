import { useParams, Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import { useCart } from '../contexts/CartContext.jsx'
import ProductCard from '../components/ProductCard.jsx'
import products from '../data/products.json'
import categories from '../data/categories.json'
import brands from '../data/brands.json'
import reviews from '../data/reviews.json'

export default function ProductDetails() {
  const { slug } = useParams()
  const { t } = useLanguage()
  const { addItem } = useCart()

  const product = products.find(p => p.slug === slug)
  if (!product) return <div className="text-center py-20 text-gray-500">Product not found</div>

  const cat = categories.find(c => c.id === product.category_id)
  const brand = brands.find(b => b.id === product.brand_id)
  const productReviews = reviews.filter(r => r.product_id === product.id)
  const related = products.filter(p => p.category_id === product.category_id && p.id !== product.id).slice(0, 4)
  const price = product.discount_price || product.price
  const hasDiscount = product.discount_price && product.discount_price < product.price

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8 mb-12">
        <div className="w-full md:w-1/2">
          <img src={product.images?.[0]} alt={product.name} className="w-full rounded-xl shadow-sm" />
        </div>
        <div className="w-full md:w-1/2">
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          {cat && <Link to={`/shop/category/${cat.slug}`} className="text-sm text-secondary hover:underline">{cat.name}</Link>}
          <div className="flex items-center gap-3 mt-3">
            <span className="text-3xl font-bold text-primary">৳{price.toLocaleString()}</span>
            {hasDiscount && <span className="text-lg text-gray-400 line-through">৳{product.price.toLocaleString()}</span>}
          </div>
          <p className="text-gray-600 mt-4 leading-relaxed">{product.description}</p>
          <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
            <div><span className="font-semibold">{t.product.sku}:</span> {product.sku}</div>
            {cat && <div><span className="font-semibold">{t.product.category}:</span> {cat.name}</div>}
            {brand && <div><span className="font-semibold">{t.product.brand}:</span> {brand.name}</div>}
            <div><span className="font-semibold">{t.product.ageGroup}:</span> {product.age_group}</div>
            <div><span className="font-semibold">{t.product.inStock}:</span> {product.stock} units</div>
          </div>
          <button onClick={() => addItem(product)} className="mt-6 bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg font-semibold text-lg transition cursor-pointer">
            {t.product.addToCart}
          </button>
        </div>
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">{t.product.reviews} ({productReviews.length})</h2>
        {productReviews.length === 0 ? <p className="text-gray-500">No reviews yet.</p> : (
          <div className="flex flex-col gap-4">
            {productReviews.map(r => (
              <div key={r.id} className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <svg key={star} className={`w-4 h-4 ${star <= r.rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                </div>
                <p className="font-semibold text-sm">{r.user_name}</p>
                <p className="text-gray-600 text-sm">{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {related.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-4">{t.product.related}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  )
}
