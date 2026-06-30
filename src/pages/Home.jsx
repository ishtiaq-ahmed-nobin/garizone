import products from '../data/products.json'
import HeroSlider from '../components/HeroSlider.jsx'
import CategorySection from '../components/CategorySection.jsx'
import ProductSlider from '../components/ProductSlider.jsx'
import ProductSection from '../components/ProductSection.jsx'
import BannerGrid from '../components/BannerGrid.jsx'
import ReviewSection from '../components/ReviewSection.jsx'
import BrandCarousel from '../components/BrandCarousel.jsx'
import Newsletter from '../components/Newsletter.jsx'
import DealsSection from '../components/DealsSection.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'

export default function Home() {
  const { t } = useLanguage()

  const newArrivals = products.filter(p => p.new_arrival)
  const bestSellers = products.filter(p => p.best_seller)
  const featured = products.filter(p => p.featured)

  return (
    <div>
      <HeroSlider />
      <CategorySection />
      <ProductSlider title={t.home.newArrivals} products={newArrivals} link="/shop?filter=new-arrivals" />
      <ProductSlider title={t.home.bestSellers} products={bestSellers} link="/shop?filter=best-sellers" />
      <ProductSlider title={t.home.featured} products={featured} link="/shop?filter=featured" />
      <DealsSection />
      <BannerGrid />
      <ReviewSection />
      <BrandCarousel />
      <Newsletter />
      <ProductSection title={t.nav.shop} products={products.slice(0, 4)} link="/shop" />
    </div>
  )
}
