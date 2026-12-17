import { useState } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Briefcase,
  TrendingUp,
  FileText,
  Send,
  Settings,
  Users,
  RefreshCw,
  Upload,
  ClipboardList,
  Menu,
  X,
  LogOut,
} from 'lucide-react'
import { CURRENT_USER } from '../lib/mockData'

const clientLinks = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/cartera', icon: Briefcase, label: 'Cartera' },
  { to: '/rendimientos', icon: TrendingUp, label: 'Rendimientos' },
  { to: '/solicitudes', icon: Send, label: 'Solicitudes' },
  { to: '/reportes', icon: FileText, label: 'Reportes' },
]

const adminLinks = [
  { to: '/admin', icon: Settings, label: 'Admin', exact: true },
  { to: '/admin/usuarios', icon: Users, label: 'Usuarios' },
  { to: '/admin/sync', icon: RefreshCw, label: 'Sincronizar' },
  { to: '/admin/reportes', icon: Upload, label: 'Subir Reportes' },
  { to: '/admin/solicitudes', icon: ClipboardList, label: 'Solicitudes' },
]

function SidebarLink({ to, icon: Icon, label, exact, onClick }) {
  return (
    <NavLink
      to={to}
      end={exact || to === '/'}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
          isActive
            ? 'bg-salvia/30 text-crema'
            : 'text-crema/70 hover:text-crema hover:bg-white/5'
        }`
      }
    >
      <Icon size={18} strokeWidth={1.5} />
      <span>{label}</span>
    </NavLink>
  )
}

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const isAdmin = CURRENT_USER.role === 'admin'

  const closeMobile = () => setMobileOpen(false)

  return (
    <div className="flex min-h-screen">
      {/* Overlay mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={closeMobile}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-bosque flex flex-col transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="p-6 pb-2">
          <h1 className="font-serif italic text-crema text-3xl tracking-tight">
            Bambu
          </h1>
          <div className="flex items-center gap-2 mt-0.5">
            <div className="h-px flex-1 bg-crema/30" />
            <span className="text-crema/60 text-[10px] tracking-[0.22em] uppercase font-mono">
              Inversiones
            </span>
          </div>
        </div>

        {/* User info */}
        <div className="px-6 py-3 mb-2">
          <p className="text-crema/90 text-sm font-medium truncate">
            {CURRENT_USER.full_name}
          </p>
          <p className="text-crema/50 text-xs font-mono tracking-wider">
            Comitente N° {CURRENT_USER.comitente_number}
          </p>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          <p className="px-4 pt-2 pb-1 text-[10px] tracking-[0.22em] uppercase text-crema/40 font-mono">
            Mi cuenta
          </p>
          {clientLinks.map((link) => (
            <SidebarLink key={link.to} {...link} onClick={closeMobile} />
          ))}

          {isAdmin && (
            <>
              <div className="h-px bg-crema/10 my-4" />
              <p className="px-4 pt-2 pb-1 text-[10px] tracking-[0.22em] uppercase text-crema/40 font-mono">
                Administracion
              </p>
              {adminLinks.map((link) => (
                <SidebarLink
                  key={link.to}
                  {...link}
                  onClick={closeMobile}
                />
              ))}
            </>
          )}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-crema/10">
          <button className="flex items-center gap-2 text-crema/50 hover:text-crema/80 text-sm transition-colors w-full px-4 py-2">
            <LogOut size={16} strokeWidth={1.5} />
            <span>Cerrar sesion</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-30 bg-bosque px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => setMobileOpen(true)}
            className="text-crema p-1"
          >
            <Menu size={24} />
          </button>
          <h1 className="font-serif italic text-crema text-xl">Bambu</h1>
          <div className="w-8" />
        </header>

        <div className="p-6 lg:p-10 max-w-6xl">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
