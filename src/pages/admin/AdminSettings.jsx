import { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'

export default function AdminSettings() {
  const { t } = useLanguage()
  const [settings, setSettings] = useState({
    site_name: 'GariZone Kids',
    site_email: 'info@garizone.com',
    site_phone: '+880 1700-000000',
    site_address: '123 Gulshan Avenue, Dhaka',
    currency: 'BDT',
    tax_rate: '5',
    shipping_fee: '100',
    free_shipping_min: '2000',
  })
  const [saved, setSaved] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">{t.admin.settings}</h2>
      <form onSubmit={handleSave} className="bg-white p-6 rounded-xl shadow-sm max-w-lg">
        <div className="flex flex-col gap-4">
          {Object.entries(settings).map(([key, val]) => (
            <div key={key}>
              <label className="text-sm font-semibold capitalize mb-1 block text-gray-700">{key.replace(/_/g, ' ')}</label>
              <input value={val} onChange={e => setSettings({...settings, [key]: e.target.value})} className="border rounded-lg px-3 py-2 w-full text-sm" />
            </div>
          ))}
        </div>
        {saved && <p className="text-green-600 text-sm mt-3">Settings saved!</p>}
        <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg text-sm font-semibold mt-4 hover:bg-primary-dark transition cursor-pointer">{t.admin.save}</button>
      </form>
    </div>
  )
}
