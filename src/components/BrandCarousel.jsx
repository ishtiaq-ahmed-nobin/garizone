import brands from '../data/brands.json'

export default function BrandCarousel() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Our Brands</h2>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {brands.map(b => (
            <div key={b.id} className="flex flex-col items-center gap-2 group">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-primary/10 transition">
                <span className="text-2xl font-bold text-gray-400 group-hover:text-primary transition">{b.name[0]}</span>
              </div>
              <span className="text-sm font-semibold text-gray-500 group-hover:text-primary transition">{b.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
