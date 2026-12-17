import { useState } from 'react'
import { Send, Plus, Clock, MessageCircle } from 'lucide-react'
import StatusBadge from '../components/StatusBadge'
import { useData } from '../context/DataContext'
import { formatCurrency, formatDateShort } from '../lib/utils'
import { sendSolicitudEmail } from '../lib/email'

const TIPOS = [
  { value: 'retiro', label: 'Retiro de fondos', desc: 'Solicitar un retiro parcial o total' },
  { value: 'deposito', label: 'Aviso de deposito', desc: 'Avisar que realizaste una transferencia' },
  { value: 'consulta', label: 'Consulta general', desc: 'Realizar una consulta a tu asesor' },
]

export default function Solicitudes() {
  const { user, requests: initialRequests } = useData()
  const [requests, setRequests] = useState(initialRequests)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    tipo: 'retiro',
    monto: '',
    moneda: 'ARS',
    descripcion: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const [sending, setSending] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    const newReq = {
      id: `r-${Date.now()}`,
      comitente_number: user.comitente_number,
      user_id: user.id,
      tipo: form.tipo,
      monto: form.monto ? parseFloat(form.monto) : null,
      moneda: form.tipo !== 'consulta' ? form.moneda : null,
      descripcion: form.descripcion,
      estado: 'pendiente',
      created_at: new Date().toISOString(),
    }
    setRequests([newReq, ...requests])

    // Enviar email de notificacion
    await sendSolicitudEmail(newReq, user.full_name)

    setForm({ tipo: 'retiro', monto: '', moneda: 'ARS', descripcion: '' })
    setSending(false)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setShowForm(false)
    }, 2500)
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3" style={{ marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 600, color: '#1F3A2B', letterSpacing: '-0.02em' }}>Solicitudes</h1>
          <p style={{ color: '#8A8478', fontSize: 14, marginTop: 4 }}>Retiros, depositos y consultas</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center justify-center gap-2 bg-bosque text-crema px-4 py-2 rounded-lg text-sm font-medium hover:bg-bosque-700 transition-colors shrink-0"
        >
          <Plus size={16} />
          Nueva solicitud
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white/60 rounded-2xl border border-hueso/50 p-5 overflow-hidden" style={{ marginBottom: 32 }}>
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 rounded-full bg-salvia-100 flex items-center justify-center mx-auto mb-3">
                <Send size={22} className="text-salvia-600" />
              </div>
              <h3 className="text-base font-semibold text-bosque">Solicitud enviada</h3>
              <p className="text-sm text-piedra mt-1">
                Recibiras una respuesta por email a la brevedad
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A8478', fontFamily: 'IBM Plex Mono', display: 'block', marginBottom: 8 }}>
                  Tipo de solicitud
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {TIPOS.map(tipo => (
                    <button
                      key={tipo.value}
                      type="button"
                      onClick={() => setForm(f => ({ ...f, tipo: tipo.value }))}
                      className={`text-left p-3 rounded-lg border-2 transition-colors ${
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

              {/* Aviso para retiros */}
              {form.tipo === 'retiro' && (
                <div className="flex gap-3 p-3 rounded-lg bg-ocre-50 border border-ocre-200">
                  <Clock size={16} className="text-ocre-600 shrink-0 mt-0.5" />
                  <div className="text-xs text-tinta leading-relaxed">
                    <p className="font-medium">Para liquidacion en el dia, el plazo maximo de solicitud es las 14:00 hs.</p>
                    <p className="text-piedra mt-1 flex items-center gap-1">
                      <MessageCircle size={12} className="shrink-0" />
                      En caso de excepciones o urgencias, por favor comunicarse por WhatsApp.
                    </p>
                  </div>
                </div>
              )}

              {form.tipo !== 'consulta' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A8478', fontFamily: 'IBM Plex Mono', display: 'block', marginBottom: 6 }}>
                      Monto
                    </label>
                    <input
                      type="number"
                      value={form.monto}
                      onChange={e => setForm(f => ({ ...f, monto: e.target.value }))}
                      placeholder="0.00"
                      className="w-full px-3 py-2 rounded-lg border border-hueso/60 bg-white/60 text-tinta font-mono text-sm focus:outline-none focus:border-bosque focus:ring-1 focus:ring-bosque/30 placeholder:text-piedra/50"
                      required
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A8478', fontFamily: 'IBM Plex Mono', display: 'block', marginBottom: 6 }}>
                      Moneda
                    </label>
                    <div className="flex gap-2">
                      {['ARS', 'USD'].map(m => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setForm(f => ({ ...f, moneda: m }))}
                          className={`flex-1 px-3 py-2 rounded-lg text-sm font-mono font-medium transition-colors ${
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
                <label style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A8478', fontFamily: 'IBM Plex Mono', display: 'block', marginBottom: 6 }}>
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
                  className="w-full px-3 py-2 rounded-lg border border-hueso/60 bg-white/60 text-tinta text-sm focus:outline-none focus:border-bosque focus:ring-1 focus:ring-bosque/30 placeholder:text-piedra/50 resize-none"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-piedra hover:text-tinta transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2 bg-bosque text-crema px-4 py-2 rounded-lg text-sm font-medium hover:bg-bosque-700 transition-colors disabled:opacity-60"
                >
                  <Send size={14} />
                  {sending ? 'Enviando...' : 'Enviar solicitud'}
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* History */}
      <div className="bg-white/60 rounded-2xl border border-hueso/50 overflow-hidden">
        <div className="px-5 py-3 border-b border-hueso/30">
          <h2 className="text-base font-semibold text-bosque">Historial</h2>
        </div>
        {requests.length === 0 ? (
          <div className="text-center py-10 text-piedra text-sm">
            No hay solicitudes anteriores
          </div>
        ) : (
          <div className="divide-y divide-hueso/20">
            {requests.map(req => (
              <div key={req.id} className="px-5 py-3.5 hover:bg-salvia-50/30 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-sm font-medium text-tinta capitalize">{req.tipo}</span>
                      <StatusBadge status={req.estado} />
                    </div>
                    <p className="text-sm text-piedra line-clamp-2">{req.descripcion}</p>
                    <p className="text-xs text-piedra/60 font-mono mt-1">
                      {formatDateShort(req.created_at)}
                    </p>
                  </div>
                  {req.monto && (
                    <div className="text-right shrink-0">
                      <p className="text-sm font-mono font-semibold text-tinta">
                        {formatCurrency(req.monto, req.moneda)}
                      </p>
                      <p style={{ fontSize: 10, color: '#8A8478', fontFamily: 'IBM Plex Mono' }}>{req.moneda}</p>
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
