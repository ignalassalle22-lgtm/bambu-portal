import { Link } from 'react-router-dom'
import { Users, RefreshCw, Upload, ClipboardList, ArrowRight } from 'lucide-react'
import { mockAllUsers, mockAllRequests } from '../../lib/mockData'

const cards = [
  {
    to: '/admin/usuarios',
    icon: Users,
    label: 'Usuarios',
    value: mockAllUsers.length,
    desc: 'comitentes registrados',
  },
  {
    to: '/admin/solicitudes',
    icon: ClipboardList,
    label: 'Solicitudes pendientes',
    value: mockAllRequests.filter(r => r.estado === 'pendiente').length,
    desc: 'requieren atencion',
  },
  {
    to: '/admin/sync',
    icon: RefreshCw,
    label: 'Sincronizacion',
    value: 'Sheets',
    desc: 'Importar posiciones desde Google Sheets',
  },
  {
    to: '/admin/reportes',
    icon: Upload,
    label: 'Reportes',
    value: 'Subir',
    desc: 'Cargar PDFs semanales por comitente',
  },
]

export default function AdminDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-bosque tracking-tight">Administracion</h1>
        <p className="text-piedra text-sm mt-1">Panel de gestion de Bambu Inversiones</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map(card => (
          <Link
            key={card.to}
            to={card.to}
            className="bg-white/60 rounded-2xl border border-hueso/50 p-6 hover:bg-white/80 hover:border-salvia/30 transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-11 h-11 rounded-xl bg-bosque/8 flex items-center justify-center">
                <card.icon size={20} className="text-bosque" strokeWidth={1.5} />
              </div>
              <ArrowRight size={18} className="text-piedra group-hover:text-bosque transition-colors" />
            </div>
            <p className="text-2xl font-mono font-semibold text-tinta">{card.value}</p>
            <p className="text-sm font-medium text-tinta mt-0.5">{card.label}</p>
            <p className="text-xs text-piedra mt-1">{card.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
