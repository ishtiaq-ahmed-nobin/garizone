import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext.jsx'

export default function Contact() {
  const { t } = useLanguage()
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-6">{t.contact.title}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <div><p className="font-semibold">{t.contact.address}</p><p className="text-gray-600 text-sm">123 Gulshan Avenue, Dhaka 1212, Bangladesh</p></div>
            </div>
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              <div><p className="font-semibold">{t.contact.phone}</p><p className="text-gray-600 text-sm">+880 1700-000000</p></div>
            </div>
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <div><p className="font-semibold">{t.contact.email}</p><p className="text-gray-600 text-sm">info@garizone.com</p></div>
            </div>
          </div>
        </div>
        <div>
          {sent ? (
            <div className="bg-green-50 border border-green-200 text-green-700 p-6 rounded-lg text-center">
              <p className="font-semibold">{t.contact.success}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input type="text" placeholder={t.contact.name} required className="border rounded-lg px-4 py-3" />
              <input type="email" placeholder={t.contact.email} required className="border rounded-lg px-4 py-3" />
              <textarea rows={5} placeholder={t.contact.message} required className="border rounded-lg px-4 py-3" />
              <button type="submit" className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition cursor-pointer">{t.contact.send}</button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
