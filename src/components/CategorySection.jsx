import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import categories from '../data/categories.json'

export default function CategorySection() {
  const { t } = useLanguage()
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">{t.home.categories}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map(cat => (
            <Link key={cat.id} to={`/shop/category/${cat.slug}`} className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-all duration-300">
              <img src={cat.image} alt={cat.name} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-bold text-lg">{cat.name}</h3>
                <p className="text-gray-200 text-sm">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
