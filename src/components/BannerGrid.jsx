import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import categories from '../data/categories.json'

export default function BannerGrid() {
  const { t } = useLanguage()
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">{t.home.banner}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link to="/shop/category/educational-toys" className="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-xl group">
            <img src="https://images.unsplash.com/photo-1599623560574-39d485900c95?w=600" alt="" className="w-full h-full object-cover min-h-[300px] group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="text-2xl font-bold">Educational Toys</h3>
              <span className="text-sm">Shop Now →</span>
            </div>
          </Link>
          <Link to="/shop/category/soft-toys" className="relative overflow-hidden rounded-xl group">
            <img src="https://images.unsplash.com/photo-1602734846297-9299fc2d4703?w=400" alt="" className="w-full h-full object-cover min-h-[200px] group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-2 left-2 text-white">
              <h3 className="font-bold">Soft Toys</h3>
              <span className="text-xs">Shop Now →</span>
            </div>
          </Link>
          <Link to="/shop/category/building-blocks" className="relative overflow-hidden rounded-xl group">
            <img src="https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400" alt="" className="w-full h-full object-cover min-h-[200px] group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-2 left-2 text-white">
              <h3 className="font-bold">Building Blocks</h3>
              <span className="text-xs">Shop Now →</span>
            </div>
          </Link>
          <Link to="/shop/category/puzzles-board-games" className="relative overflow-hidden rounded-xl group">
            <img src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400" alt="" className="w-full h-full object-cover min-h-[200px] group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-2 left-2 text-white">
              <h3 className="font-bold">Puzzles & Games</h3>
              <span className="text-xs">Shop Now →</span>
            </div>
          </Link>
          <Link to="/shop/category/remote-control-toys" className="relative overflow-hidden rounded-xl group">
            <img src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400" alt="" className="w-full h-full object-cover min-h-[200px] group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-2 left-2 text-white">
              <h3 className="font-bold">RC Toys</h3>
              <span className="text-xs">Shop Now →</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
