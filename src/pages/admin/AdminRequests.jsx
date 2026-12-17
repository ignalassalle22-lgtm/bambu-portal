import { useState } from 'react'
import { Filter } from 'lucide-react'
import StatusBadge from '../../components/StatusBadge'
import { mockAllRequests, mockAllUsers } from '../../lib/mockData'
import { formatCurrency, formatDateShort } from '../../lib/utils'

const ESTADOS = ['todos', 'pendiente', 'en_proceso', 'completada', 'rechazada']
const TIPOS = ['todos', 'retiro', 'deposito', 'consulta']

export default function AdminRequests() {
  const [requests, setRequests] = useState(mockAllRequests)
  const [filterEstado, setFilterEstado] = useState('todos')
  const [filterTipo, setFilterTipo] = useState('todos')

  const filtered = requests.filter(r => {
    if (filterEstado !== 'todos' && r.estado !== filterEstado) return false
    if (filterTipo !== 'todos' && r.tipo !== filterTipo) return false
    return true
  })

  const getUserName = (comitente) => {
    const user = mockAllUsers.find(u => u.comitente_number === comitente)
    return user?.full_name || `Comitente ${comitente}`
  }

  const updateEstado = (id, newEstado) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, estado: newEstado } : r))
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-bosque tracking-tight">Solicitudes</h1>
        <p className="text-piedra text-sm mt-1">
          {requests.filter(r => r.estado === 'pendiente').length} pendientes de {requests.length} totales
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <Filter size={16} className="text-piedra" />
        <div className="flex gap-1.5">
          {TIPOS.map(t => (
            <button
              key={t}
              onClick={() => setFilterTipo(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize ${
                filterTipo === t
                  ? 'bg-bosque text-crema'
                  : 'bg-white/60 text-piedra hover:bg-hueso/40 border border-hueso/50'
              }`}
            >
              {t === 'todos' ? 'Todos' : t}
            </button>
          ))}
        </div>
        <div className="h-4 w-px bg-hueso/60" />
        <div className="flex gap-1.5 flex-wrap">
          {ESTADOS.map(e => (
            <button
              key={e}
              onClick={() => setFilterEstado(e)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize ${
                filterEstado === e
                  ? 'bg-bosque text-crema'
                  : 'bg-white/60 text-piedra hover:bg-hueso/40 border border-hueso/50'
              }`}
            >
              {e === 'todos' ? 'Todos' : e.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Requests list */}
      <div className="bg-white/60 rounded-2xl border border-hueso/50 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-piedra">
            No hay solicitudes con los filtros seleccionados
          </div>
        ) : (
          <div className="divide-y divide-hueso/20">
            {filtered.map(req => (
              <div key={req.id} className="px-6 py-4 hover:bg-salvia-50/30 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-sm font-medium text-tinta capitalize">{req.tipo}</span>
                      <StatusBadge status={req.estado} />
                      <span className="text-xs text-piedra font-mono">
                        #{req.comitente_number} · {getUserName(req.comitente_number)}
                      </span>
                    </div>
                    <p className="text-sm text-piedra line-clamp-1">{req.descripcion}</p>
                    <p className="text-xs text-piedra/60 font-mono mt-1">{formatDateShort(req.created_at)}</p>
                  </div>

                  {/* Amount */}
                  {req.monto && (
                    <div className="text-right shrink-0">
                      <p className="text-sm font-mono font-semibold text-tinta">
                        {formatCurrency(req.monto, req.moneda)}
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-1.5 shrink-0">
                    {req.estado === 'pendiente' && (
                      <>
                        <button
                          onClick={() => updateEstado(req.id, 'en_proceso')}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-salvia-100 text-salvia-600 hover:bg-salvia-200 transition-colors"
                        >
                          En proceso
                        </button>
                        <button
                          onClick={() => updateEstado(req.id, 'rechazada')}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-terracota-50 text-terracota hover:bg-terracota-100 transition-colors"
                        >
                          Rechazar
                        </button>
                      </>
                    )}
                    {req.estado === 'en_proceso' && (
                      <button
                        onClick={() => updateEstado(req.id, 'completada')}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-bosque/10 text-bosque hover:bg-bosque/20 transition-colors"
                      >
                        Completar
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
