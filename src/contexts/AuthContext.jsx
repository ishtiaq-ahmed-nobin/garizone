import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [admin, setAdmin] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('garizone_user')
    const savedAdmin = localStorage.getItem('garizone_admin')
    if (saved) setUser(JSON.parse(saved))
    if (savedAdmin) setAdmin(JSON.parse(savedAdmin))
  }, [])

  const loginUser = (email, password) => {
    if (email === 'user@garizone.com' && password === 'user123') {
      const u = { id: 1, name: 'Demo User', email, phone: '01700000000' }
      setUser(u)
      localStorage.setItem('garizone_user', JSON.stringify(u))
      return { success: true }
    }
    return { success: false, message: 'Invalid credentials' }
  }

  const registerUser = (data) => {
    const u = { id: Date.now(), ...data }
    setUser(u)
    localStorage.setItem('garizone_user', JSON.stringify(u))
    return { success: true }
  }

  const loginAdmin = (email, password) => {
    if (email === 'admin@garizone.com' && password === 'admin123') {
      const a = { id: 1, name: 'Admin', email, role: 'super_admin' }
      setAdmin(a)
      localStorage.setItem('garizone_admin', JSON.stringify(a))
      return { success: true }
    }
    return { success: false, message: 'Invalid credentials' }
  }

  const logout = () => {
    setUser(null)
    setAdmin(null)
    localStorage.removeItem('garizone_user')
    localStorage.removeItem('garizone_admin')
  }

  return (
    <AuthContext.Provider value={{ user, admin, loginUser, registerUser, loginAdmin, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
