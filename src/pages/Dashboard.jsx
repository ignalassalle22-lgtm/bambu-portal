import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts'
import { Briefcase, TrendingUp, FileText, Send, ArrowRight } from 'lucide-react'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'
import { CURRENT_USER, mockPositions, mockHistory, mockRequests, mockReports } from '../lib/mockData'
import { formatCurrency, formatDateShort } from '../lib/utils'

export default function Dashboard() {
  const totalARS = useMemo(
    () => mockPositions.filter(p => p.moneda === 'ARS').reduce((s, p) => s + p.valor_actual, 0),
    []
  )
  const totalUSD = useMemo(
    () => mockPositions.filter(p => p.moneda === 'USD').reduce((s, p) => s + p.valor_actual, 0),
    []
  )

  const last30 = useMemo(() => mockHistory.slice(-30), [])
  const rendimiento30d = useMemo(() => {
    if (last30.length < 2) return 0
    const first = last30[0].valor_total_usd
    const last = last30[last30.length - 1].valor_total_usd
    return ((last - first) / first) * 100
  }, [last30])

  const last7 = mockHistory.slice(-7)
  const rendimiento7d = useMemo(() => {
    if (last7.length < 2) return 0
    const first = last7[0].valor_total_usd
    const last = last7[last7.length - 1].valor_total_usd
    return ((last - first) / first) * 100
  }, [last7])

  const chartData = last30.map(h => ({
    fecha: h.fecha.slice(5), // MM-DD
    usd: h.valor_total_usd,
  }))

  const pendingRequests = mockRequests.filter(r => r.estado === 'pendiente' || r.estado === 'en_proceso')
  const latestReport = mockReports[0]

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-bosque tracking-tight">
          Buen dia, {CURRENT_USER.full_name.split(' ')[0]}
        </h1>
        <p className="text-piedra mt-1">
          Resumen de tu cartera al {formatDateShort(mockPositions[0]?.fecha_actualizacion)}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Cartera ARS"
          value={formatCurrency(totalARS, 'ARS')}
          icon={Briefcase}
        />
        <StatCard
          label="Cartera USD"
          value={formatCurrency(totalUSD, 'USD')}
          icon={Briefcase}
        />
        <StatCard
          label="Rend. 7 dias"
          value={`${rendimiento7d >= 0 ? '+' : ''}${rendimiento7d.toFixed(2)}%`}
          change={rendimiento7d}
          subtitle="en USD"
          icon={TrendingUp}
        />
        <StatCard
          label="Rend. 30 dias"
          value={`${rendimiento30d >= 0 ? '+' : ''}${rendimiento30d.toFixed(2)}%`}
          change={rendimiento30d}
          subtitle="en USD"
          icon={TrendingUp}
        />
      </div>

      {/* Chart */}
      <div className="bg-white/60 rounded-2xl p-6 border border-hueso/50 mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-bosque">Evolucion de cartera</h2>
            <p className="text-xs text-piedra font-mono tracking-wider uppercase">Ultimos 30 dias · USD</p>
          </div>
          <Link
            to="/rendimientos"
            className="text-sm text-salvia-600 hover:text-bosque flex items-center gap-1 transition-colors"
          >
            Ver detalle <ArrowRight size={14} />
          </Link>
        </div>
        <ResponsiveContainer width="100%" height={260}>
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
              tick={{ fontSize: 11, fill: '#8A8478', fontFamily: 'IBM Plex Mono' }}
              interval="preserveStartEnd"
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#8A8478', fontFamily: 'IBM Plex Mono' }}
              tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
              width={55}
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

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick actions */}
        <div className="bg-white/60 rounded-2xl p-6 border border-hueso/50">
          <h2 className="text-lg font-semibold text-bosque mb-4">Acceso rapido</h2>
          <div className="space-y-3">
            <Link
              to="/solicitudes"
              className="flex items-center gap-3 p-3 rounded-xl bg-crema hover:bg-hueso/30 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-salvia/15 flex items-center justify-center">
                <Send size={18} className="text-salvia-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-tinta">Nueva solicitud</p>
                <p className="text-xs text-piedra">Retiro, deposito o consulta</p>
              </div>
              <ArrowRight size={16} className="text-piedra group-hover:text-bosque transition-colors" />
            </Link>
            {latestReport && (
              <Link
                to="/reportes"
                className="flex items-center gap-3 p-3 rounded-xl bg-crema hover:bg-hueso/30 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-bosque/10 flex items-center justify-center">
                  <FileText size={18} className="text-bosque" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-tinta">{latestReport.titulo}</p>
                  <p className="text-xs text-piedra">{formatDateShort(latestReport.fecha)}</p>
                </div>
                <ArrowRight size={16} className="text-piedra group-hover:text-bosque transition-colors" />
              </Link>
            )}
          </div>
        </div>

        {/* Recent requests */}
        <div className="bg-white/60 rounded-2xl p-6 border border-hueso/50">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-bosque">Solicitudes recientes</h2>
            <Link
              to="/solicitudes"
              className="text-sm text-salvia-600 hover:text-bosque flex items-center gap-1 transition-colors"
            >
              Ver todas <ArrowRight size={14} />
            </Link>
          </div>
          {pendingRequests.length === 0 ? (
            <p className="text-sm text-piedra py-4">No hay solicitudes pendientes</p>
          ) : (
            <div className="space-y-3">
              {mockRequests.slice(0, 3).map((req) => (
                <div key={req.id} className="flex items-center justify-between p-3 rounded-xl bg-crema">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-tinta capitalize">{req.tipo}</p>
                    <p className="text-xs text-piedra truncate">{req.descripcion}</p>
                  </div>
                  <StatusBadge status={req.estado} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
