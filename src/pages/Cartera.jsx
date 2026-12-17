import { useState, useMemo } from 'react'
import { Briefcase, Filter } from 'lucide-react'
import { mockPositions } from '../lib/mockData'
import { formatCurrency, formatNumber, formatPercent, formatDateShort } from '../lib/utils'

const TIPOS = ['todos', 'accion', 'bono', 'cedear', 'fci', 'caucion']
const MONEDAS = ['todas', 'ARS', 'USD']

export default function Cartera() {
  const [filterTipo, setFilterTipo] = useState('todos')
  const [filterMoneda, setFilterMoneda] = useState('todas')

  const filtered = useMemo(() => {
    return mockPositions.filter(p => {
      if (filterTipo !== 'todos' && p.tipo !== filterTipo) return false
      if (filterMoneda !== 'todas' && p.moneda !== filterMoneda) return false
      return true
    })
  }, [filterTipo, filterMoneda])

  const totals = useMemo(() => {
    const ars = filtered.filter(p => p.moneda === 'ARS').reduce((s, p) => s + p.valor_actual, 0)
    const usd = filtered.filter(p => p.moneda === 'USD').reduce((s, p) => s + p.valor_actual, 0)
    return { ars, usd }
  }, [filtered])

  const fechaActualizacion = mockPositions[0]?.fecha_actualizacion

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-semibold text-bosque tracking-tight">Cartera</h1>
          <p className="text-piedra text-sm mt-1">
            Posiciones actualizadas al {formatDateShort(fechaActualizacion)}
          </p>
        </div>
        <div className="flex gap-4 font-mono text-sm">
          <div className="bg-white/60 rounded-xl px-4 py-2 border border-hueso/50">
            <span className="text-piedra text-[10px] tracking-[0.22em] uppercase block">Total ARS</span>
            <span className="text-tinta font-semibold">{formatCurrency(totals.ars, 'ARS')}</span>
          </div>
          <div className="bg-white/60 rounded-xl px-4 py-2 border border-hueso/50">
            <span className="text-piedra text-[10px] tracking-[0.22em] uppercase block">Total USD</span>
            <span className="text-tinta font-semibold">{formatCurrency(totals.usd, 'USD')}</span>
          </div>
        </div>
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
              <th className="text-left px-5 py-3.5 text-[10px] tracking-[0.22em] uppercase text-piedra font-mono font-medium">Especie</th>
              <th className="text-left px-3 py-3.5 text-[10px] tracking-[0.22em] uppercase text-piedra font-mono font-medium">Ticker</th>
              <th className="text-right px-3 py-3.5 text-[10px] tracking-[0.22em] uppercase text-piedra font-mono font-medium">Cantidad</th>
              <th className="text-right px-3 py-3.5 text-[10px] tracking-[0.22em] uppercase text-piedra font-mono font-medium hidden md:table-cell">P. Compra</th>
              <th className="text-right px-3 py-3.5 text-[10px] tracking-[0.22em] uppercase text-piedra font-mono font-medium">P. Actual</th>
              <th className="text-right px-3 py-3.5 text-[10px] tracking-[0.22em] uppercase text-piedra font-mono font-medium">Valor</th>
              <th className="text-right px-5 py-3.5 text-[10px] tracking-[0.22em] uppercase text-piedra font-mono font-medium">Var. %</th>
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
                  <td className="px-5 py-3.5">
                    <div>
                      <span className="font-medium text-tinta">{pos.especie}</span>
                      <span className="ml-2 text-[10px] tracking-[0.15em] uppercase text-piedra font-mono bg-crema-200/60 px-1.5 py-0.5 rounded">
                        {pos.tipo === 'fci' ? 'FCI' : pos.tipo}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3.5 font-mono text-tinta font-medium">{pos.ticker}</td>
                  <td className="px-3 py-3.5 font-mono text-right text-tinta">{formatNumber(pos.cantidad, pos.cantidad % 1 !== 0 ? 2 : 0)}</td>
                  <td className="px-3 py-3.5 font-mono text-right text-piedra hidden md:table-cell">{formatNumber(pos.precio_compra)}</td>
                  <td className="px-3 py-3.5 font-mono text-right text-tinta">{formatNumber(pos.precio_actual)}</td>
                  <td className="px-3 py-3.5 font-mono text-right text-tinta font-medium">
                    <span className="text-[10px] text-piedra mr-1">{pos.moneda}</span>
                    {formatNumber(pos.valor_actual, 0)}
                  </td>
                  <td className={`px-5 py-3.5 font-mono text-right font-medium ${
                    variacion == null
                      ? 'text-piedra'
                      : variacion >= 0
                      ? 'text-salvia-600'
                      : 'text-terracota'
                  }`}>
                    {variacion != null ? formatPercent(variacion) : '-'}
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
