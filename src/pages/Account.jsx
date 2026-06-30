import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'

export default function Account() {
  const navigate = useNavigate()
  const { user, admin, loginUser, registerUser, loginAdmin, logout } = useAuth()
  const { t } = useLanguage()
  const [isAdmin, setIsAdmin] = useState(false)
  const [isRegister, setIsRegister] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (admin) navigate('/admin', { replace: true })
  }, [admin, navigate])

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    let result
    if (isAdmin) result = loginAdmin(email, password)
    else result = loginUser(email, password)
    if (!result.success) setError(result.message)
  }

  const handleRegister = (e) => {
    e.preventDefault()
    setError('')
    const result = registerUser({ name, email, phone })
    if (!result.success) setError(result.message)
  }

  if (user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">{t.account.title}</h1>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-primary">{user.name?.[0]}</span>
            </div>
            <div>
              <h2 className="font-bold text-lg">{user.name}</h2>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>
          <h3 className="font-semibold mb-3">{t.account.orders}</h3>
          <p className="text-gray-500 text-sm mb-6">{t.account.noOrders}</p>
          <button onClick={logout} className="bg-red-500 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition cursor-pointer">{t.auth.logout}</button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
        <button onClick={() => { setIsAdmin(false); setIsRegister(false); setError('') }} className={`flex-1 py-2 text-sm font-semibold rounded-md transition cursor-pointer ${!isAdmin ? 'bg-white shadow-sm' : ''}`}>{t.auth.userLogin}</button>
        <button onClick={() => { setIsAdmin(true); setIsRegister(false); setError('') }} className={`flex-1 py-2 text-sm font-semibold rounded-md transition cursor-pointer ${isAdmin ? 'bg-white shadow-sm' : ''}`}>{t.auth.adminLogin}</button>
      </div>
      <h1 className="text-2xl font-bold text-center mb-6">{isAdmin ? t.auth.adminLogin : t.auth.login}</h1>
      {!isAdmin && (
        <div className="text-center mb-4">
          <button onClick={() => { setIsRegister(!isRegister); setError('') }} className="text-primary text-sm hover:underline cursor-pointer">
            {isRegister ? t.auth.hasAccount : t.auth.noAccount}
          </button>
        </div>
      )}
      <form onSubmit={isRegister ? handleRegister : handleLogin} className="flex flex-col gap-4">
        {isRegister && (
          <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder={t.auth.name} required className="border rounded-lg px-4 py-3" />
        )}
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder={t.auth.email} required className="border rounded-lg px-4 py-3" />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder={t.auth.password} required className="border rounded-lg px-4 py-3" />
        {isRegister && (
          <input type="text" value={phone} onChange={e => setPhone(e.target.value)} placeholder={t.auth.phone} className="border rounded-lg px-4 py-3" />
        )}
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button type="submit" className="bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary-dark transition cursor-pointer">
          {isRegister ? t.auth.register : t.auth.login}
        </button>
      </form>
      <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-dashed border-gray-300">
        <p className="text-xs text-gray-500 font-semibold mb-2">{t.auth.demoCredentials}:</p>
        {isAdmin ? (
          <div className="text-xs text-gray-600">
            <p>Email: <strong>admin@garizone.com</strong></p>
            <p>Password: <strong>admin123</strong></p>
          </div>
        ) : (
          <div className="text-xs text-gray-600">
            <p>Email: <strong>user@garizone.com</strong></p>
            <p>Password: <strong>user123</strong></p>
          </div>
        )}
      </div>
    </div>
  )
}
