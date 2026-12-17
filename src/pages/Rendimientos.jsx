import { useState, useMemo } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { useData } from '../context/DataContext'
import { formatCurrency, formatPercent } from '../lib/utils'

const PERIODS = [
  { key: '7d', label: '7D', days: 7 },
  { key: '30d', label: '1M', days: 30 },
  { key: '90d', label: '3M', days: 90 },
  { key: '180d', label: '6M', days: 180 },
  { key: 'ytd', label: 'YTD', days: null },
  { key: 'all', label: 'Todo', days: null },
]

export default function Rendimientos() {
  const { positions, history } = useData()
  const [period, setPeriod] = useState('30d')
  const [currency, setCurrency] = useState('usd')

  const filteredHistory = useMemo(() => {
    const sel = PERIODS.find(p => p.key === period)
    if (period === 'all') return history
    if (period === 'ytd') {
      const yearStart = new Date().getFullYear() + '-01-01'
      return history.filter(h => h.fecha >= yearStart)
    }
    return history.slice(-(sel?.days || 30))
  }, [period, history])

  const chartData = useMemo(() => {
    return filteredHistory.map(h => ({
      fecha: h.fecha.slice(5),
      valor: currency === 'usd' ? h.valor_total_usd : h.valor_total_ars,
    }))
  }, [filteredHistory, currency])

  const rendimiento = useMemo(() => {
    if (filteredHistory.length < 2) return { pct: 0, abs: 0 }
    const first = currency === 'usd' ? filteredHistory[0].valor_total_usd : filteredHistory[0].valor_total_ars
    const last = currency === 'usd'
      ? filteredHistory[filteredHistory.length - 1].valor_total_usd
      : filteredHistory[filteredHistory.length - 1].valor_total_ars
    return {
      pct: ((last - first) / first) * 100,
      abs: last - first,
    }
  }, [filteredHistory, currency])

  const isPositive = rendimiento.pct >= 0

  // Rendimiento por especie (simulado a partir de precio compra vs actual)
  const especieRendimientos = useMemo(() => {
    return positions
      .filter(p => p.precio_compra && p.precio_compra > 0)
      .map(p => ({
        ...p,
        rendimiento_pct: ((p.precio_actual - p.precio_compra) / p.precio_compra) * 100,
        ganancia: (p.precio_actual - p.precio_compra) * p.cantidad,
      }))
      .sort((a, b) => b.rendimiento_pct - a.rendimiento_pct)
  }, [positions])

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 600, color: '#1F3A2B', letterSpacing: '-0.02em' }}>Rendimientos</h1>
        <p style={{ color: '#8A8478', fontSize: 14, marginTop: 4 }}>Evolucion y performance de tu cartera</p>
      </div>

      {/* Period selector + currency toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4" style={{ marginBottom: 32 }}>
        <div className="flex gap-1.5">
          {PERIODS.map(p => (
            <button
              key={p.key}
              onClick={() => setPeriod(p.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                period === p.key
                  ? 'bg-bosque text-crema'
                  : 'bg-white/60 text-piedra hover:bg-hueso/40 border border-hueso/50'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => setCurrency('ars')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
              currency === 'ars'
                ? 'bg-bosque text-crema'
                : 'bg-white/60 text-piedra hover:bg-hueso/40 border border-hueso/50'
            }`}
          >
            ARS
          </button>
          <button
            onClick={() => setCurrency('usd')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
              currency === 'usd'
                ? 'bg-bosque text-crema'
                : 'bg-white/60 text-piedra hover:bg-hueso/40 border border-hueso/50'
            }`}
          >
            USD
          </button>
        </div>
      </div>

      {/* Rendimiento summary */}
      <div className="grid grid-cols-2 gap-3" style={{ marginBottom: 32 }}>
        <div className="bg-white/60 rounded-2xl p-4 sm:p-5 border border-hueso/50 overflow-hidden">
          <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A8478', fontFamily: 'IBM Plex Mono' }}>
            Rendimiento
          </span>
          <div className="flex items-center gap-2 mt-2">
            {isPositive ? (
              <TrendingUp size={22} className="text-salvia-600 shrink-0" />
            ) : (
              <TrendingDown size={22} className="text-terracota shrink-0" />
            )}
            <span className={`text-2xl sm:text-3xl font-mono font-semibold tracking-tight truncate ${
              isPositive ? 'text-salvia-600' : 'text-terracota'
            }`}>
              {formatPercent(rendimiento.pct)}
            </span>
          </div>
        </div>
        <div className="bg-white/60 rounded-2xl p-4 sm:p-5 border border-hueso/50 overflow-hidden">
          <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A8478', fontFamily: 'IBM Plex Mono' }}>
            Ganancia / Perdida
          </span>
          <p className={`text-xl sm:text-2xl font-mono font-semibold tracking-tight mt-2 truncate ${
            isPositive ? 'text-salvia-600' : 'text-terracota'
          }`}>
            {formatCurrency(rendimiento.abs, currency === 'usd' ? 'USD' : 'ARS')}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white/60 rounded-2xl p-4 sm:p-6 border border-hueso/50" style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 18, fontWeight: 600, color: '#1F3A2B', marginBottom: 4 }}>Evolucion del valor</h2>
        <p style={{ fontSize: 10, color: '#8A8478', fontFamily: 'IBM Plex Mono', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>
          {currency.toUpperCase()} · {PERIODS.find(p => p.key === period)?.label}
        </p>
        <div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="gradientRend" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={isPositive ? '#7A8A6E' : '#BB542B'} stopOpacity={0.25} />
                <stop offset="95%" stopColor={isPositive ? '#7A8A6E' : '#BB542B'} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#D7CDB6" strokeOpacity={0.5} />
            <XAxis
              dataKey="fecha"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#8A8478', fontFamily: 'IBM Plex Mono' }}
              interval="preserveStartEnd"
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#8A8478', fontFamily: 'IBM Plex Mono' }}
              tickFormatter={v =>
                currency === 'usd'
                  ? `$${(v / 1000).toFixed(0)}k`
                  : `$${(v / 1000000).toFixed(1)}M`
              }
              width={60}
            />
            <Tooltip
              contentStyle={{
                background: '#1F3A2B',
                border: 'none',
                borderRadius: 12,
                color: '#F5EFE0',
                fontFamily: 'IBM Plex Mono',
                fontSize: 13,
              }}
              formatter={(value) => [
                formatCurrency(value, currency === 'usd' ? 'USD' : 'ARS'),
                'Valor',
              ]}
            />
            <Area
              type="monotone"
              dataKey="valor"
              stroke={isPositive ? '#1F3A2B' : '#BB542B'}
              strokeWidth={2}
              fill="url(#gradientRend)"
            />
          </AreaChart>
        </ResponsiveContainer>
        </div>
      </div>

      {/* Rendimiento por especie */}
      <div className="bg-white/60 rounded-2xl border border-hueso/50 overflow-hidden">
        <div className="px-5 py-3 border-b border-hueso/30">
          <h2 style={{ fontSize: 18, fontWeight: 600, color: '#1F3A2B' }}>Rendimiento por especie</h2>
          <p style={{ fontSize: 12, color: '#8A8478', marginTop: 2 }}>Variacion desde precio de compra</p>
        </div>
        <div className="divide-y divide-hueso/20">
          {especieRendimientos.map(esp => (
            <div key={esp.id} className="flex items-center justify-between px-5 py-3 hover:bg-salvia-50/40 transition-colors">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-mono font-semibold text-tinta">{esp.ticker}</p>
                <p className="text-xs text-piedra font-mono">{esp.moneda}</p>
              </div>
              <div className="text-right ml-4">
                <p className={`text-sm font-mono font-semibold ${
                  esp.rendimiento_pct >= 0 ? 'text-salvia-600' : 'text-terracota'
                }`}>
                  {formatPercent(esp.rendimiento_pct)}
                </p>
                <p className={`text-xs font-mono ${
                  esp.ganancia >= 0 ? 'text-salvia-500' : 'text-terracota/80'
                }`}>
                  {formatCurrency(esp.ganancia, esp.moneda)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
