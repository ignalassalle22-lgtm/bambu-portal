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
} from 'lucide-react'
import { CURRENT_USER } from '../lib/mockData'

const clientLinks = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/cartera', icon: Briefcase, label: 'Cartera' },
  { to: '/rendimientos', icon: TrendingUp, label: 'Rendimientos' },
  { to: '/solicitudes', icon: Send, label: 'Solicitudes' },
  { to: '/reportes', icon: FileText, label: 'Reportes' },
]

function SidebarLink({ to, icon: Icon, label, collapsed, onClick }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
          collapsed ? 'px-3 py-3.5 justify-center' : 'px-4 py-3.5'
        } ${
          isActive
            ? 'bg-salvia/30 text-crema'
            : 'text-crema/70 hover:text-crema hover:bg-white/5'
        }`
      }
      title={collapsed ? label : undefined}
    >
      <Icon size={18} strokeWidth={1.5} className="shrink-0" />
      {!collapsed && <span>{label}</span>}
    </NavLink>
  )
}

const SIDEBAR_COLLAPSED = 64
const SIDEBAR_EXPANDED = 256

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [hovered, setHovered] = useState(false)

  const closeMobile = () => setMobileOpen(false)
  const collapsed = !hovered

  return (
    <div className="flex min-h-screen">
      {/* Overlay mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={closeMobile}
        />
      )}

      {/* Sidebar - desktop */}
      <div
        className="hidden lg:block shrink-0 transition-all duration-300 ease-in-out"
        style={{ width: collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_EXPANDED }}
      />
      <aside
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="hidden lg:flex fixed top-0 left-0 z-50 h-screen bg-bosque flex-col transition-all duration-300 ease-in-out overflow-hidden"
        style={{ width: collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_EXPANDED }}
      >
        {/* Logo */}
        <div className={`shrink-0 transition-all duration-300 ${collapsed ? 'px-2 py-6' : 'px-6 py-7 pb-3'}`}>
          {collapsed ? (
            <div className="text-center">
              <p className="font-serif italic text-crema text-2xl leading-none">B</p>
              <p className="text-crema/40 text-[6px] tracking-[0.15em] uppercase font-mono mt-1 leading-none">Inv.</p>
            </div>
          ) : (
            <>
              <h1 className="font-serif italic text-crema text-3xl tracking-tight leading-none">
                Bambú
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <div className="h-px flex-1 bg-crema/30" />
                <span className="text-crema/60 text-[10px] tracking-[0.22em] uppercase font-mono">
                  Inversiones
                </span>
              </div>
            </>
          )}
        </div>

        {/* User info */}
        {!collapsed && (
          <div className="px-6 py-4 mb-2 shrink-0">
            <p className="text-crema/90 text-sm font-medium truncate">
              {CURRENT_USER.full_name}
            </p>
            <p className="text-crema/50 text-xs font-mono tracking-wider">
              N° {CURRENT_USER.comitente_number}
            </p>
          </div>
        )}

        {/* Nav links */}
        <nav className={`flex-1 flex flex-col justify-center space-y-3 overflow-y-auto overflow-x-hidden ${collapsed ? 'px-2' : 'px-3'}`}>
          {!collapsed && (
            <p className="px-4 pb-1 text-[10px] tracking-[0.22em] uppercase text-crema/40 font-mono">
              Mi cuenta
            </p>
          )}
          {clientLinks.map((link) => (
            <SidebarLink key={link.to} {...link} collapsed={collapsed} />
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-crema/10 shrink-0">
          <button className={`flex items-center gap-2 text-crema/50 hover:text-crema/80 text-sm transition-colors w-full rounded-lg py-2.5 ${
            collapsed ? 'justify-center px-2' : 'px-4'
          }`}>
            <LogOut size={16} strokeWidth={1.5} className="shrink-0" />
            {!collapsed && <span>Cerrar sesion</span>}
          </button>
        </div>
      </aside>

      {/* Sidebar - mobile */}
      <aside
        className={`lg:hidden fixed top-0 left-0 z-50 h-screen w-64 bg-bosque flex flex-col transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 pb-2">
          <h1 className="font-serif italic text-crema text-3xl tracking-tight leading-none">
            Bambú
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <div className="h-px flex-1 bg-crema/30" />
            <span className="text-crema/60 text-[10px] tracking-[0.22em] uppercase font-mono">
              Inversiones
            </span>
          </div>
        </div>
        <div className="px-6 py-3 mb-1">
          <p className="text-crema/90 text-sm font-medium truncate">
            {CURRENT_USER.full_name}
          </p>
          <p className="text-crema/50 text-xs font-mono tracking-wider">
            N° {CURRENT_USER.comitente_number}
          </p>
        </div>
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          <p className="px-4 pt-2 pb-1 text-[10px] tracking-[0.22em] uppercase text-crema/40 font-mono">
            Mi cuenta
          </p>
          {clientLinks.map((link) => (
            <SidebarLink key={link.to} {...link} collapsed={false} onClick={closeMobile} />
          ))}
        </nav>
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
          <h1 className="font-serif italic text-crema text-xl">
            Bambú<span className="text-crema/60 text-xs font-mono tracking-[0.15em] uppercase ml-2 font-normal not-italic">Inversiones</span>
          </h1>
          <div className="w-8" />
        </header>

        <div className="p-5 lg:p-8 xl:p-10 max-w-5xl">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
