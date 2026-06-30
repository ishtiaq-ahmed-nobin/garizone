import { Link } from 'react-router-dom'
import ProductCard from './ProductCard.jsx'

export default function ProductSection({ title, products, link }) {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">{title}</h2>
          {link && <Link to={link} className="text-primary hover:text-primary-dark font-semibold transition">View All →</Link>}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  )
}
