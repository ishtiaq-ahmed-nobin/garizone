import { useRef } from 'react'
import ProductCard from './ProductCard.jsx'

export default function ProductSlider({ title, products, link }) {
  const scrollRef = useRef(null)

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' })
    }
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">{title}</h2>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex gap-1">
              <button onClick={() => scroll(-1)} className="w-10 h-10 border rounded-full flex items-center justify-center hover:bg-gray-100 transition cursor-pointer">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button onClick={() => scroll(1)} className="w-10 h-10 border rounded-full flex items-center justify-center hover:bg-gray-100 transition cursor-pointer">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
            {link && <a href={link} className="text-primary hover:text-primary-dark font-semibold transition text-sm">View All →</a>}
          </div>
        </div>
        <div className="relative">
          <div ref={scrollRef} className="flex gap-6 overflow-x-auto scrollbar-hide pb-2" style={{ scrollSnapType: 'x mandatory' }}>
            {products.map(p => (
              <div key={p.id} className="flex-shrink-0 w-72" style={{ scrollSnapAlign: 'start' }}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
