import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts'
import { Briefcase, TrendingUp, FileText, Send, ArrowRight } from 'lucide-react'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'
import { useData } from '../context/DataContext'
import { formatCurrency, formatDateShort } from '../lib/utils'

export default function Dashboard() {
  const { user, positions, history, requests, reports, tiposCambio } = useData()

  const totalARS = useMemo(
    () => positions.filter(p => p.moneda === 'ARS').reduce((s, p) => s + p.valor_actual, 0),
    [positions]
  )
  const totalUSD = useMemo(
    () => positions.filter(p => p.moneda === 'USD').reduce((s, p) => s + p.valor_actual, 0),
    [positions]
  )

  // Valuaciones totales en cada moneda
  const valuaciones = useMemo(() => {
    const ars = totalARS + (tiposCambio.usd_mep > 0 ? totalUSD * tiposCambio.usd_mep : 0)
    const usdMep = tiposCambio.usd_mep > 0 ? totalARS / tiposCambio.usd_mep + totalUSD : totalUSD
    const usdCable = tiposCambio.usd_cable > 0 ? totalARS / tiposCambio.usd_cable + totalUSD : totalUSD
    return { ars, usdMep, usdCable }
  }, [totalARS, totalUSD, tiposCambio])

  const last30 = useMemo(() => history.slice(-30), [history])
  const rendimiento30d = useMemo(() => {
    if (last30.length < 2) return 0
    const first = last30[0].valor_total_usd
    const last = last30[last30.length - 1].valor_total_usd
    return ((last - first) / first) * 100
  }, [last30])

  const last7 = history.slice(-7)
  const rendimiento7d = useMemo(() => {
    if (last7.length < 2) return 0
    const first = last7[0].valor_total_usd
    const last = last7[last7.length - 1].valor_total_usd
    return ((last - first) / first) * 100
  }, [last7])

  const chartData = last30.map(h => {
    // fecha viene como "YYYY-MM-DD", convertir a "DD/MM"
    const parts = h.fecha.split('-')
    return {
      fecha: parts.length === 3 ? `${parts[2]}/${parts[1]}` : h.fecha.slice(5),
      usd: h.valor_total_usd,
    }
  })

  const latestReport = reports[0]

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 600, color: '#1F3A2B', letterSpacing: '-0.02em' }}>
          Buen dia, {user.full_name.split(' ')[0]}
        </h1>
        <p style={{ color: '#8A8478', fontSize: 14, marginTop: 4 }}>
          Resumen al {formatDateShort(positions[0]?.fecha_actualizacion)}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3" style={{ marginBottom: 32 }}>
        <StatCard
          label="Cartera ARS"
          value={formatCurrency(valuaciones.ars, 'ARS')}
          icon={Briefcase}
        />
        <StatCard
          label="Cartera USD MEP"
          value={formatCurrency(valuaciones.usdMep, 'USD')}
          icon={Briefcase}
        />
        <StatCard
          label="Cartera USD Cable"
          value={formatCurrency(valuaciones.usdCable, 'USD')}
          icon={Briefcase}
        />
        <StatCard
          label="Rend. 30D"
          value={`${rendimiento30d >= 0 ? '+' : ''}${rendimiento30d.toFixed(2)}%`}
          change={rendimiento30d}
          subtitle="USD"
          icon={TrendingUp}
        />
      </div>

      {/* Chart */}
      <div className="bg-white/60 rounded-xl p-4 sm:p-5 border border-hueso/50 overflow-hidden" style={{ marginBottom: 32 }}>
        <div className="flex items-center justify-between mb-4 gap-2">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-semibold text-bosque truncate">Evolucion de cartera</h2>
            <p style={{ fontSize: 10, color: '#8A8478', fontFamily: 'IBM Plex Mono', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Ultimos 30 dias · USD</p>
          </div>
          <Link
            to="/rendimientos"
            className="text-xs sm:text-sm text-salvia-600 hover:text-bosque flex items-center gap-1 transition-colors shrink-0"
          >
            Detalle <ArrowRight size={14} />
          </Link>
        </div>
        <div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorUsd" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7A8A6E" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7A8A6E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="fecha"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#8A8478', fontFamily: 'IBM Plex Mono' }}
                interval="preserveStartEnd"
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#8A8478', fontFamily: 'IBM Plex Mono' }}
                tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
                width={48}
              />
              <Tooltip
                contentStyle={{
                  background: '#1F3A2B',
                  border: 'none',
                  borderRadius: 12,
                  color: '#F5EFE0',
                  fontFamily: 'IBM Plex Mono',
                  fontSize: 12,
                  padding: '8px 12px',
                }}
                formatter={(value) => [`USD ${value.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`, 'Valor']}
                labelFormatter={(label) => label}
              />
              <Area
                type="monotone"
                dataKey="usd"
                stroke="#1F3A2B"
                strokeWidth={2}
                fill="url(#colorUsd)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Quick actions */}
        <div className="bg-white/60 rounded-xl p-4 border border-hueso/50">
          <h2 className="text-base font-semibold text-bosque mb-3">Acceso rapido</h2>
          <div className="space-y-2">
            <Link
              to="/solicitudes"
              className="flex items-center gap-3 p-3 rounded-xl bg-white hover:bg-hueso/20 transition-colors group"
            >
              <div className="w-9 h-9 rounded-lg bg-salvia/15 flex items-center justify-center shrink-0">
                <Send size={16} className="text-salvia-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-tinta">Nueva solicitud</p>
                <p className="text-xs text-piedra">Retiro, deposito o consulta</p>
              </div>
              <ArrowRight size={14} className="text-piedra group-hover:text-bosque transition-colors shrink-0" />
            </Link>
            {latestReport && (
              <Link
                to="/reportes"
                className="flex items-center gap-3 p-3 rounded-xl bg-white hover:bg-hueso/20 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-bosque/10 flex items-center justify-center shrink-0">
                  <FileText size={16} className="text-bosque" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-tinta truncate">{latestReport.titulo}</p>
                  <p className="text-xs text-piedra">{formatDateShort(latestReport.fecha)}</p>
                </div>
                <ArrowRight size={14} className="text-piedra group-hover:text-bosque transition-colors shrink-0" />
              </Link>
            )}
          </div>
        </div>

        {/* Recent requests */}
        <div className="bg-white/60 rounded-xl p-4 border border-hueso/50">
          <div className="flex items-center justify-between mb-3 gap-2">
            <h2 className="text-base font-semibold text-bosque">Solicitudes recientes</h2>
            <Link
              to="/solicitudes"
              className="text-xs text-salvia-600 hover:text-bosque flex items-center gap-1 transition-colors shrink-0"
            >
              Ver todas <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-2">
            {requests.slice(0, 3).map((req) => (
              <div key={req.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-tinta capitalize">{req.tipo}</p>
                  <p className="text-xs text-piedra truncate">{req.descripcion}</p>
                </div>
                <StatusBadge status={req.estado} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
