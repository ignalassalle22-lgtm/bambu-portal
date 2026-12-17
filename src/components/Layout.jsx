import { useState } from 'react'
import { Outlet, NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Briefcase,
  TrendingUp,
  FileText,
  Send,
  Menu,
  LogOut,
  X,
  User,
} from 'lucide-react'
import { CURRENT_USER } from '../lib/mockData'

const clientLinks = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/cartera', icon: Briefcase, label: 'Cartera' },
  { to: '/rendimientos', icon: TrendingUp, label: 'Rendimientos' },
  { to: '/solicitudes', icon: Send, label: 'Solicitudes' },
  { to: '/reportes', icon: FileText, label: 'Reportes' },
]

function SidebarLink({ to, icon: Icon, label, onClick }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg text-[15px] font-medium transition-all duration-200 px-4 py-2.5 ${
          isActive
            ? 'bg-salvia/30 text-crema'
            : 'text-crema/70 hover:text-crema hover:bg-white/5'
        }`
      }
    >
      <Icon size={20} strokeWidth={1.5} className="shrink-0" />
      <span>{label}</span>
    </NavLink>
  )
}

const SIDEBAR_WIDTH = 220

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeMobile = () => setMobileOpen(false)

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="px-6 pt-8 pb-6 shrink-0">
        <h1 className="font-serif italic text-crema text-5xl tracking-tight leading-none">
          Bambú
        </h1>
        <div className="flex items-center gap-2 mt-2">
          <div className="h-px flex-1 bg-crema/30" />
          <span className="text-crema/60 text-[11px] tracking-[0.22em] uppercase font-mono">
            Inversiones
          </span>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-3 overflow-y-auto">
        <p className="px-4 pt-1 pb-3 text-[10px] tracking-[0.22em] uppercase text-crema/40 font-mono">
          Mi cuenta
        </p>
        <div className="flex flex-col gap-3">
          {clientLinks.map((link) => (
            <SidebarLink key={link.to} {...link} onClick={mobileOpen ? closeMobile : undefined} />
          ))}
        </div>
      </nav>

      {/* Cerrar sesion */}
      <div className="px-3 pb-3 shrink-0">
        <button className="flex items-center gap-3 text-crema/50 hover:text-crema/80 text-sm transition-colors w-full rounded-lg px-4 py-2.5">
          <LogOut size={18} strokeWidth={1.5} className="shrink-0" />
          <span>Cerrar sesion</span>
        </button>
      </div>

      {/* User info */}
      <div className="px-4 py-4 border-t border-crema/10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-salvia/30 flex items-center justify-center shrink-0">
            <User size={18} className="text-crema/80" strokeWidth={1.5} />
          </div>
          <div className="min-w-0">
            <p className="text-crema/90 text-sm font-medium truncate">
              {CURRENT_USER.full_name}
            </p>
            <p className="text-crema/50 text-[11px] font-mono tracking-wider">
              N° {CURRENT_USER.comitente_number}
            </p>
          </div>
        </div>
      </div>
    </>
  )

  return (
    <div className="flex min-h-screen">
      {/* Overlay mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={closeMobile}
        />
      )}

      {/* Sidebar - desktop (always visible) */}
      <div
        className="hidden lg:block shrink-0"
        style={{ width: SIDEBAR_WIDTH }}
      />
      <aside
        className="hidden lg:flex fixed top-0 left-0 z-50 h-screen bg-bosque flex-col overflow-hidden"
        style={{ width: SIDEBAR_WIDTH }}
      >
        {sidebarContent}
      </aside>

      {/* Sidebar - mobile */}
      <aside
        className={`lg:hidden fixed top-0 left-0 z-50 h-screen bg-bosque flex flex-col transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ width: SIDEBAR_WIDTH }}
      >
        <button
          onClick={closeMobile}
          className="absolute top-4 right-4 text-crema/60 hover:text-crema"
        >
          <X size={20} />
        </button>
        {sidebarContent}
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 overflow-x-hidden">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-30 bg-bosque px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => setMobileOpen(true)}
            className="text-crema p-1"
          >
            <Menu size={24} />
          </button>
          <h1 className="font-serif italic text-crema text-xl">
            Bambú<span className="text-crema/60 text-xs font-mono tracking-[0.15em] uppercase ml-2 font-normal not-italic">Inversiones</span>
          </h1>
          <div className="w-8" />
        </header>

        <div className="p-5 lg:px-10 lg:py-7 xl:px-14 xl:py-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
