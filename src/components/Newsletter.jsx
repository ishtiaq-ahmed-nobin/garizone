import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext.jsx'

export default function Newsletter() {
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) { setSent(true); setEmail('') }
  }

  return (
    <section className="py-16 bg-primary">
      <div className="max-w-3xl mx-auto px-4 text-center text-white">
        <h2 className="text-3xl font-bold mb-2">{t.home.newsletter.title}</h2>
        <p className="mb-6 opacity-90">{t.home.newsletter.subtitle}</p>
        {sent ? (
          <p className="text-lg font-semibold">Thank you for subscribing! 🎉</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder={t.home.newsletter.placeholder} required className="flex-1 px-4 py-3 rounded-lg text-gray-800" />
            <button type="submit" className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition cursor-pointer">{t.home.newsletter.btn}</button>
          </form>
        )}
      </div>
    </section>
  )
}
