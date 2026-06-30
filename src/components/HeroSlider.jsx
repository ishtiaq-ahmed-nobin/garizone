import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import slidesData from '../data/slides.json'

export default function HeroSlider() {
  const { lang, t } = useLanguage()
  const [current, setCurrent] = useState(0)
  const slides = slidesData

  useEffect(() => {
    const timer = setInterval(() => setCurrent(prev => (prev + 1) % slides.length), 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <section className="relative overflow-hidden bg-gray-900" style={{ height: '500px' }}>
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current ? 'opacity-100' : 'opacity-0'}`}
        >
          <img src={slide.bg} alt="" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4 animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">{lang === 'en' ? slide.title_en : slide.title_bn}</h1>
              <p className="text-lg md:text-xl mb-8 text-gray-200">{lang === 'en' ? slide.subtitle_en : slide.subtitle_bn}</p>
              <Link to={slide.btn_link} className="inline-block bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg font-semibold text-lg transition">
                {lang === 'en' ? slide.btn_text_en : slide.btn_text_bn}
              </Link>
            </div>
          </div>
        </div>
      ))}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)} className={`w-3 h-3 rounded-full transition cursor-pointer ${i === current ? 'bg-primary' : 'bg-white/50'}`} />
        ))}
      </div>
    </section>
  )
}
