import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import ProductCard from '../components/ProductCard.jsx'
import products from '../data/products.json'
import categories from '../data/categories.json'

export default function Shop() {
  const { t } = useLanguage()
  const [searchParams] = useSearchParams()
  const [selectedCat, setSelectedCat] = useState(searchParams.get('category') || '')
  const [sortBy, setSortBy] = useState('')
  const [priceRange, setPriceRange] = useState([0, 10000])
  const [ageGroup, setAgeGroup] = useState('')

  let filtered = [...products]

  if (selectedCat) {
    const cat = categories.find(c => c.slug === selectedCat)
    if (cat) filtered = filtered.filter(p => p.category_id === cat.id)
  }

  if (ageGroup) filtered = filtered.filter(p => p.age_group === ageGroup)

  filtered = filtered.filter(p => {
    const price = p.discount_price || p.price
    return price >= priceRange[0] && price <= priceRange[1]
  })

  if (sortBy === 'price-asc') filtered.sort((a, b) => (a.discount_price || a.price) - (b.discount_price || b.price))
  else if (sortBy === 'price-desc') filtered.sort((a, b) => (b.discount_price || b.price) - (a.discount_price || a.price))
  else if (sortBy === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name))
  else if (sortBy === 'newest') filtered.sort((a, b) => b.id - a.id)

  const ageGroups = [...new Set(products.map(p => p.age_group).filter(Boolean))]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">{t.shop.title} ({filtered.length})</h1>
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white p-4 rounded-xl shadow-sm border sticky top-20">
            <h3 className="font-bold mb-3">{t.shop.categories}</h3>
            <div className="flex flex-col gap-1 mb-4">
              <button onClick={() => setSelectedCat('')} className={`text-left px-3 py-2 rounded text-sm transition cursor-pointer ${!selectedCat ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}>All</button>
              {categories.map(c => (
                <button key={c.id} onClick={() => setSelectedCat(c.slug)} className={`text-left px-3 py-2 rounded text-sm transition cursor-pointer ${selectedCat === c.slug ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}>{c.name}</button>
              ))}
            </div>
            <h3 className="font-bold mb-3">{t.shop.ageGroup}</h3>
            <div className="flex flex-col gap-1 mb-4">
              <button onClick={() => setAgeGroup('')} className={`text-left px-3 py-2 rounded text-sm transition cursor-pointer ${!ageGroup ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}>All</button>
              {ageGroups.map(a => (
                <button key={a} onClick={() => setAgeGroup(a)} className={`text-left px-3 py-2 rounded text-sm transition cursor-pointer ${ageGroup === a ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}>{a}</button>
              ))}
            </div>
            <button onClick={() => { setSelectedCat(''); setAgeGroup(''); setSortBy(''); setPriceRange([0, 10000]) }} className="text-sm text-primary hover:underline">{t.shop.clear}</button>
          </div>
        </aside>
        <div className="flex-1">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600">{t.shop.sort}:</label>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="border rounded px-3 py-1 text-sm">
                <option value="">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-500">{t.shop.noProducts}</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
