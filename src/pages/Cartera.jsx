import { useState, useMemo } from 'react'
import { Filter } from 'lucide-react'
import { useData } from '../context/DataContext'
import { formatCurrency, formatNumber, formatPercent, formatDateShort } from '../lib/utils'

const TIPOS = ['todos', 'accion', 'bono', 'cedear', 'fci', 'caucion']
const MONEDAS = ['todas', 'ARS', 'USD']

export default function Cartera() {
  const { positions, tiposCambio } = useData()
  const [filterTipo, setFilterTipo] = useState('todos')
  const [filterMoneda, setFilterMoneda] = useState('todas')

  const filtered = useMemo(() => {
    return positions.filter(p => {
      if (filterTipo !== 'todos' && p.tipo !== filterTipo) return false
      if (filterMoneda !== 'todas' && p.moneda !== filterMoneda) return false
      return true
    })
  }, [filterTipo, filterMoneda])

  const totals = useMemo(() => {
    const arsRaw = filtered.filter(p => p.moneda === 'ARS').reduce((s, p) => s + p.valor_actual, 0)
    const usdRaw = filtered.filter(p => p.moneda === 'USD').reduce((s, p) => s + p.valor_actual, 0)
    const ars = arsRaw + (tiposCambio.usd_mep > 0 ? usdRaw * tiposCambio.usd_mep : 0)
    const usdMep = tiposCambio.usd_mep > 0 ? arsRaw / tiposCambio.usd_mep + usdRaw : usdRaw
    const usdCable = tiposCambio.usd_cable > 0 ? arsRaw / tiposCambio.usd_cable + usdRaw : usdRaw
    return { ars, usdMep, usdCable }
  }, [filtered, tiposCambio])

  const fechaActualizacion = positions[0]?.fecha_actualizacion

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4" style={{ marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 600, color: '#1F3A2B', letterSpacing: '-0.02em' }}>Cartera</h1>
          <p style={{ color: '#8A8478', fontSize: 14, marginTop: 4 }}>
            Posiciones al {formatDateShort(fechaActualizacion)}
          </p>
        </div>
        <div className="flex gap-3 font-mono text-sm">
          <div className="bg-white/60 rounded-xl px-3 py-2 border border-hueso/50">
            <span style={{ color: '#8A8478', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', display: 'block' }}>ARS</span>
            <span className="text-tinta font-semibold text-sm">{formatCurrency(totals.ars, 'ARS')}</span>
          </div>
          <div className="bg-white/60 rounded-xl px-3 py-2 border border-hueso/50">
            <span style={{ color: '#8A8478', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', display: 'block' }}>USD MEP</span>
            <span className="text-tinta font-semibold text-sm">{formatCurrency(totals.usdMep, 'USD')}</span>
          </div>
          <div className="bg-white/60 rounded-xl px-3 py-2 border border-hueso/50">
            <span style={{ color: '#8A8478', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', display: 'block' }}>USD Cable</span>
            <span className="text-tinta font-semibold text-sm">{formatCurrency(totals.usdCable, 'USD')}</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2" style={{ marginBottom: 32 }}>
        <Filter size={14} className="text-piedra" />
        <div className="flex flex-wrap gap-1.5">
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
              {t === 'todos' ? 'Todos' : t === 'fci' ? 'FCI' : t}
            </button>
          ))}
        </div>
        <div className="h-4 w-px bg-hueso/60" />
        <div className="flex gap-1.5">
          {MONEDAS.map(m => (
            <button
              key={m}
              onClick={() => setFilterMoneda(m)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filterMoneda === m
                  ? 'bg-bosque text-crema'
                  : 'bg-white/60 text-piedra hover:bg-hueso/40 border border-hueso/50'
              }`}
            >
              {m === 'todas' ? 'Todas' : m}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white/60 rounded-2xl border border-hueso/50 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-hueso/40">
              <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A8478', fontFamily: 'IBM Plex Mono', fontWeight: 500, whiteSpace: 'nowrap' }}>Ticker</th>
              <th style={{ textAlign: 'right', padding: '12px 12px', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A8478', fontFamily: 'IBM Plex Mono', fontWeight: 500, whiteSpace: 'nowrap' }}>Var. %</th>
              <th style={{ textAlign: 'right', padding: '12px 12px', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A8478', fontFamily: 'IBM Plex Mono', fontWeight: 500, whiteSpace: 'nowrap' }}>Cantidad</th>
              <th className="hidden md:table-cell" style={{ textAlign: 'right', padding: '12px 12px', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A8478', fontFamily: 'IBM Plex Mono', fontWeight: 500, whiteSpace: 'nowrap' }}>P. Compra</th>
              <th style={{ textAlign: 'right', padding: '12px 12px', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A8478', fontFamily: 'IBM Plex Mono', fontWeight: 500, whiteSpace: 'nowrap' }}>P. Actual</th>
              <th style={{ textAlign: 'right', padding: '12px 16px', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A8478', fontFamily: 'IBM Plex Mono', fontWeight: 500, whiteSpace: 'nowrap' }}>Valor</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((pos, i) => {
              const variacion = pos.precio_compra
                ? ((pos.precio_actual - pos.precio_compra) / pos.precio_compra) * 100
                : null
              return (
                <tr
                  key={pos.id}
                  className={`border-b border-hueso/20 hover:bg-salvia-50/50 transition-colors ${
                    i === filtered.length - 1 ? 'border-b-0' : ''
                  }`}
                >
                  <td className="px-4 py-3">
                    <span className="font-mono font-semibold text-tinta">{pos.ticker}</span>
                    <span style={{ marginLeft: 8, fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8A8478', fontFamily: 'IBM Plex Mono', backgroundColor: 'rgba(215,205,182,0.3)', padding: '2px 6px', borderRadius: 4 }}>
                      {pos.tipo === 'fci' ? 'FCI' : pos.tipo}
                    </span>
                  </td>
                  <td className={`px-3 py-3 font-mono text-right font-semibold ${
                    variacion == null
                      ? 'text-piedra'
                      : variacion >= 0
                      ? 'text-salvia-600'
                      : 'text-terracota'
                  }`}>
                    {variacion != null ? formatPercent(variacion) : '-'}
                  </td>
                  <td className="px-3 py-3 font-mono text-right text-tinta">{formatNumber(pos.cantidad, pos.cantidad % 1 !== 0 ? 2 : 0)}</td>
                  <td className="px-3 py-3 font-mono text-right text-piedra hidden md:table-cell">{formatNumber(pos.precio_compra)}</td>
                  <td className="px-3 py-3 font-mono text-right text-tinta">{formatNumber(pos.precio_actual)}</td>
                  <td className="px-4 py-3 font-mono text-right text-tinta font-medium">
                    <span style={{ fontSize: 10, color: '#8A8478', marginRight: 4 }}>{pos.moneda}</span>
                    {formatNumber(pos.valor_actual, 0)}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-piedra">
            No hay posiciones con los filtros seleccionados
          </div>
        )}
      </div>
    </div>
  )
}
