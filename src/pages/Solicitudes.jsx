import { useState } from 'react'
import { Send, Plus, ChevronDown } from 'lucide-react'
import StatusBadge from '../components/StatusBadge'
import { CURRENT_USER, mockRequests } from '../lib/mockData'
import { formatCurrency, formatDateShort } from '../lib/utils'

const TIPOS = [
  { value: 'retiro', label: 'Retiro de fondos', desc: 'Solicitar un retiro parcial o total de tu cuenta' },
  { value: 'deposito', label: 'Aviso de deposito', desc: 'Avisar que realizaste una transferencia a tu cuenta' },
  { value: 'consulta', label: 'Consulta general', desc: 'Realizar una consulta a tu asesor' },
]

export default function Solicitudes() {
  const [requests, setRequests] = useState(mockRequests)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    tipo: 'retiro',
    monto: '',
    moneda: 'ARS',
    descripcion: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const newReq = {
      id: `r-${Date.now()}`,
      comitente_number: CURRENT_USER.comitente_number,
      user_id: CURRENT_USER.id,
      tipo: form.tipo,
      monto: form.monto ? parseFloat(form.monto) : null,
      moneda: form.tipo !== 'consulta' ? form.moneda : null,
      descripcion: form.descripcion,
      estado: 'pendiente',
      created_at: new Date().toISOString(),
    }
    setRequests([newReq, ...requests])
    setForm({ tipo: 'retiro', monto: '', moneda: 'ARS', descripcion: '' })
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setShowForm(false)
    }, 2500)
  }

  const selectedTipo = TIPOS.find(t => t.value === form.tipo)

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-semibold text-bosque tracking-tight">Solicitudes</h1>
          <p className="text-piedra text-sm mt-1">Retiros, depositos y consultas</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 bg-bosque text-crema px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-bosque-700 transition-colors"
        >
          <Plus size={16} />
          Nueva solicitud
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white/60 rounded-2xl border border-hueso/50 p-6 mb-8">
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-salvia-100 flex items-center justify-center mx-auto mb-4">
                <Send size={24} className="text-salvia-600" />
              </div>
              <h3 className="text-lg font-semibold text-bosque">Solicitud enviada</h3>
              <p className="text-sm text-piedra mt-1">
                Recibiras una respuesta por email a la brevedad
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-[10px] tracking-[0.22em] uppercase text-piedra font-mono block mb-2">
                  Tipo de solicitud
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {TIPOS.map(tipo => (
                    <button
                      key={tipo.value}
                      type="button"
                      onClick={() => setForm(f => ({ ...f, tipo: tipo.value }))}
                      className={`text-left p-4 rounded-xl border-2 transition-colors ${
                        form.tipo === tipo.value
                          ? 'border-bosque bg-bosque/5'
                          : 'border-hueso/50 hover:border-salvia/50 bg-white/40'
                      }`}
                    >
                      <p className="text-sm font-medium text-tinta">{tipo.label}</p>
                      <p className="text-xs text-piedra mt-0.5">{tipo.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {form.tipo !== 'consulta' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] tracking-[0.22em] uppercase text-piedra font-mono block mb-2">
                      Monto
                    </label>
                    <input
                      type="number"
                      value={form.monto}
                      onChange={e => setForm(f => ({ ...f, monto: e.target.value }))}
                      placeholder="0.00"
                      className="w-full px-4 py-2.5 rounded-xl border border-hueso/60 bg-white/60 text-tinta font-mono focus:outline-none focus:border-bosque focus:ring-1 focus:ring-bosque/30 placeholder:text-piedra/50"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[10px] tracking-[0.22em] uppercase text-piedra font-mono block mb-2">
                      Moneda
                    </label>
                    <div className="flex gap-2">
                      {['ARS', 'USD'].map(m => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setForm(f => ({ ...f, moneda: m }))}
                          className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-mono font-medium transition-colors ${
                            form.moneda === m
                              ? 'bg-bosque text-crema'
                              : 'bg-white/60 text-piedra border border-hueso/60 hover:bg-hueso/20'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="text-[10px] tracking-[0.22em] uppercase text-piedra font-mono block mb-2">
                  Descripcion / detalle
                </label>
                <textarea
                  value={form.descripcion}
                  onChange={e => setForm(f => ({ ...f, descripcion: e.target.value }))}
                  rows={3}
                  placeholder={
                    form.tipo === 'retiro'
                      ? 'Ej: Retiro parcial para gastos operativos...'
                      : form.tipo === 'deposito'
                      ? 'Ej: Transferencia desde Banco Galicia, comprobante adjunto...'
                      : 'Escribi tu consulta...'
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-hueso/60 bg-white/60 text-tinta focus:outline-none focus:border-bosque focus:ring-1 focus:ring-bosque/30 placeholder:text-piedra/50 resize-none"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2.5 rounded-xl text-sm font-medium text-piedra hover:text-tinta transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-bosque text-crema px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-bosque-700 transition-colors"
                >
                  <Send size={15} />
                  Enviar solicitud
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* History */}
      <div className="bg-white/60 rounded-2xl border border-hueso/50 overflow-hidden">
        <div className="px-6 py-4 border-b border-hueso/30">
          <h2 className="text-lg font-semibold text-bosque">Historial</h2>
        </div>
        {requests.length === 0 ? (
          <div className="text-center py-12 text-piedra">
            No hay solicitudes anteriores
          </div>
        ) : (
          <div className="divide-y divide-hueso/20">
            {requests.map(req => (
              <div key={req.id} className="px-6 py-4 hover:bg-salvia-50/30 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-tinta capitalize">{req.tipo}</span>
                      <StatusBadge status={req.estado} />
                    </div>
                    <p className="text-sm text-piedra line-clamp-2">{req.descripcion}</p>
                    <p className="text-xs text-piedra/60 font-mono mt-1.5">
                      {formatDateShort(req.created_at)}
                    </p>
                  </div>
                  {req.monto && (
                    <div className="text-right shrink-0">
                      <p className="text-sm font-mono font-semibold text-tinta">
                        {formatCurrency(req.monto, req.moneda)}
                      </p>
                      <p className="text-[10px] text-piedra font-mono">{req.moneda}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
