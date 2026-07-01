import { useLanguage } from '../contexts/LanguageContext.jsx'

export default function About() {
  const { t } = useLanguage()
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-6">{t.about.title}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div>
          <img src="https://images.unsplash.com/photo-1599623560574-39d485900c95?w=600" alt="About GariZone" className="w-full rounded-xl shadow-sm" />
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-3">{t.about.story}</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            GariZone Kids started with a simple mission: bring joy to every child in Bangladesh through quality toys that inspire creativity, learning, and fun. Founded in 2023, we have grown from a small shop to one of the most trusted toy retailers in the country.
          </p>
          <h2 className="text-2xl font-bold mb-3">{t.about.mission}</h2>
          <p className="text-gray-600 leading-relaxed">
            We believe every child deserves access to toys that not only entertain but also educate. That's why we carefully curate our collection to include toys that promote cognitive development, physical activity, and imaginative play.
          </p>
        </div>
      </div>
      <h2 className="text-2xl font-bold mb-6 text-center">{t.about.team}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { name: 'Rahim Ahmed', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200' },
          { name: 'Fatima Begum', role: 'Head of Operations', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200' },
          { name: 'Kamal Hasan', role: 'Product Manager', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200' },
        ].map(m => (
          <div key={m.name} className="text-center">
            <img src={m.img} alt={m.name} className="w-24 h-24 rounded-full mx-auto object-cover mb-3" />
            <h3 className="font-bold">{m.name}</h3>
            <p className="text-sm text-gray-500">{m.role}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
