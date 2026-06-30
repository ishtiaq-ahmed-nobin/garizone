import { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'

export default function AdminUsers() {
  const { t } = useLanguage()
  const [users, setUsers] = useState([
    { id: 1, name: 'Demo User', email: 'user@garizone.com', phone: '01700000000', role: 'user' },
    { id: 2, name: 'Rahim Ahmed', email: 'rahim@email.com', phone: '01711111111', role: 'user' },
    { id: 3, name: 'Fatima Begum', email: 'fatima@email.com', phone: '01722222222', role: 'user' },
  ])

  const handleDelete = (id) => {
    if (window.confirm(t.admin.confirm)) setUsers(users.filter(u => u.id !== id))
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">{t.admin.users}</h2>
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b bg-gray-50 text-left"><th className="p-3">{t.admin.id}</th><th>{t.admin.name}</th><th>{t.admin.email}</th><th>Phone</th><th>Role</th><th>{t.admin.action}</th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-b hover:bg-gray-50"><td className="p-3">{u.id}</td><td className="font-medium">{u.name}</td><td>{u.email}</td><td>{u.phone}</td><td><span className="text-xs font-semibold bg-gray-100 px-2 py-1 rounded">{u.role}</span></td><td><button onClick={() => handleDelete(u.id)} className="text-red-500 hover:underline text-xs cursor-pointer">{t.admin.delete}</button></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
