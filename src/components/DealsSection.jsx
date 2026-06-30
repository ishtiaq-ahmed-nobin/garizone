import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import products from '../data/products.json'

export default function DealsSection() {
  const { t } = useLanguage()
  const scrollRef = useRef(null)
  const deals = products.filter(p => p.discount_price)

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' })
    }
  }

  return (
    <section className="py-16 bg-gradient-to-br from-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">{t.home.deals}</h2>
          <div className="hidden md:flex gap-1">
            <button onClick={() => scroll(-1)} className="w-10 h-10 border rounded-full flex items-center justify-center hover:bg-white/60 transition cursor-pointer">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button onClick={() => scroll(1)} className="w-10 h-10 border rounded-full flex items-center justify-center hover:bg-white/60 transition cursor-pointer">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
        <div ref={scrollRef} className="flex gap-6 overflow-x-auto scrollbar-hide pb-2" style={{ scrollSnapType: 'x mandatory' }}>
          {deals.map(p => (
            <div key={p.id} className="flex-shrink-0 w-72" style={{ scrollSnapAlign: 'start' }}>
              <Link to={`/product/${p.slug}`} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition group flex flex-col items-center text-center h-full">
                <img src={p.images?.[0]} alt={p.name} className="w-40 h-40 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform" loading="lazy" />
                <h3 className="font-bold text-gray-800 mb-1">{p.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-accent">৳{p.discount_price.toLocaleString()}</span>
                  <span className="text-sm text-gray-400 line-through">৳{p.price.toLocaleString()}</span>
                </div>
                <span className="mt-2 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                  Save ৳{(p.price - p.discount_price).toLocaleString()}
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
