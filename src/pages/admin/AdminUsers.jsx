import { useState } from 'react'
import { Users, Plus, Search } from 'lucide-react'
import { mockAllUsers } from '../../lib/mockData'
import { formatDateShort } from '../../lib/utils'

export default function AdminUsers() {
  const [users, setUsers] = useState(mockAllUsers)
  const [search, setSearch] = useState('')
  const [showNew, setShowNew] = useState(false)
  const [newUser, setNewUser] = useState({
    full_name: '',
    email: '',
    comitente_number: '',
  })

  const filtered = users.filter(u =>
    u.full_name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.comitente_number.toString().includes(search)
  )

  const handleCreate = (e) => {
    e.preventDefault()
    const user = {
      id: `u-${Date.now()}`,
      ...newUser,
      comitente_number: parseInt(newUser.comitente_number),
      role: 'client',
      created_at: new Date().toISOString().split('T')[0],
    }
    setUsers([...users, user])
    setNewUser({ full_name: '', email: '', comitente_number: '' })
    setShowNew(false)
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-semibold text-bosque tracking-tight">Usuarios</h1>
          <p className="text-piedra text-sm mt-1">{users.length} comitentes registrados</p>
        </div>
        <button
          onClick={() => setShowNew(!showNew)}
          className="inline-flex items-center gap-2 bg-bosque text-crema px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-bosque-700 transition-colors"
        >
          <Plus size={16} />
          Nuevo usuario
        </button>
      </div>

      {/* New user form */}
      {showNew && (
        <form onSubmit={handleCreate} className="bg-white/60 rounded-2xl border border-hueso/50 p-6 mb-6">
          <h3 className="text-sm font-semibold text-bosque mb-4">Crear nuevo comitente</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="text-[10px] tracking-[0.22em] uppercase text-piedra font-mono block mb-1.5">
                Nombre completo
              </label>
              <input
                type="text"
                value={newUser.full_name}
                onChange={e => setNewUser(u => ({ ...u, full_name: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-hueso/60 bg-white/60 text-tinta focus:outline-none focus:border-bosque focus:ring-1 focus:ring-bosque/30"
                required
              />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.22em] uppercase text-piedra font-mono block mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={newUser.email}
                onChange={e => setNewUser(u => ({ ...u, email: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-hueso/60 bg-white/60 text-tinta focus:outline-none focus:border-bosque focus:ring-1 focus:ring-bosque/30"
                required
              />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.22em] uppercase text-piedra font-mono block mb-1.5">
                N° Comitente
              </label>
              <input
                type="number"
                value={newUser.comitente_number}
                onChange={e => setNewUser(u => ({ ...u, comitente_number: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-hueso/60 bg-white/60 text-tinta font-mono focus:outline-none focus:border-bosque focus:ring-1 focus:ring-bosque/30"
                required
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setShowNew(false)} className="px-4 py-2 text-sm text-piedra hover:text-tinta">
              Cancelar
            </button>
            <button type="submit" className="bg-bosque text-crema px-5 py-2 rounded-xl text-sm font-medium hover:bg-bosque-700 transition-colors">
              Crear usuario
            </button>
          </div>
        </form>
      )}

      {/* Search */}
      <div className="relative mb-4">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-piedra" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar por nombre, email o comitente..."
          className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-hueso/60 bg-white/60 text-tinta text-sm focus:outline-none focus:border-bosque focus:ring-1 focus:ring-bosque/30 placeholder:text-piedra/50"
        />
      </div>

      {/* Table */}
      <div className="bg-white/60 rounded-2xl border border-hueso/50 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-hueso/40">
              <th className="text-left px-5 py-3.5 text-[10px] tracking-[0.22em] uppercase text-piedra font-mono font-medium">Nombre</th>
              <th className="text-left px-3 py-3.5 text-[10px] tracking-[0.22em] uppercase text-piedra font-mono font-medium">Email</th>
              <th className="text-left px-3 py-3.5 text-[10px] tracking-[0.22em] uppercase text-piedra font-mono font-medium">Comitente</th>
              <th className="text-left px-3 py-3.5 text-[10px] tracking-[0.22em] uppercase text-piedra font-mono font-medium">Rol</th>
              <th className="text-left px-5 py-3.5 text-[10px] tracking-[0.22em] uppercase text-piedra font-mono font-medium">Creado</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(user => (
              <tr key={user.id} className="border-b border-hueso/20 last:border-b-0 hover:bg-salvia-50/50 transition-colors">
                <td className="px-5 py-3.5 font-medium text-tinta">{user.full_name}</td>
                <td className="px-3 py-3.5 text-piedra">{user.email}</td>
                <td className="px-3 py-3.5 font-mono text-tinta">{user.comitente_number}</td>
                <td className="px-3 py-3.5">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                    user.role === 'admin'
                      ? 'bg-bosque/10 text-bosque'
                      : 'bg-salvia-100 text-salvia-600'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-5 py-3.5 font-mono text-piedra text-xs">{formatDateShort(user.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-piedra">No se encontraron usuarios</div>
        )}
      </div>
    </div>
  )
}
