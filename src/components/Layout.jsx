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
  ChevronDown,
} from 'lucide-react'
import { useData } from '../context/DataContext'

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
        `flex items-center gap-3 rounded-lg text-[15px] font-medium transition-all duration-200 ${
          collapsed ? 'px-3 py-2.5 justify-center' : 'px-4 py-2.5'
        } ${
          isActive
            ? 'bg-salvia/30 text-crema'
            : 'text-crema/70 hover:text-crema hover:bg-white/5'
        }`
      }
      title={collapsed ? label : undefined}
    >
      <Icon size={collapsed ? 22 : 20} strokeWidth={1.5} className="shrink-0" />
      {!collapsed && <span className="whitespace-nowrap">{label}</span>}
    </NavLink>
  )
}

const SIDEBAR_COLLAPSED = 64
const SIDEBAR_EXPANDED = 220

export default function Layout() {
  const { user, allCuentas, switchCuenta, selectedCuenta } = useData()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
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

      {/* Sidebar spacer - desktop */}
      <div
        className="hidden lg:block shrink-0 transition-all duration-300 ease-in-out"
        style={{ width: collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_EXPANDED }}
      />

      {/* Sidebar - desktop */}
      <aside
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="hidden lg:flex fixed top-0 left-0 z-50 h-screen bg-bosque flex-col transition-all duration-300 ease-in-out overflow-hidden"
        style={{ width: collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_EXPANDED }}
      >
        {/* Logo */}
        <div className={`shrink-0 transition-all duration-300 ${collapsed ? 'px-3 pt-7 pb-4' : 'px-6 pt-8 pb-6'}`}>
          {collapsed ? (
            <p className="font-serif italic text-crema text-3xl text-center leading-none">B</p>
          ) : (
            <>
              <h1 className="font-serif italic text-crema text-5xl tracking-tight leading-none">
                Bambú
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <div className="h-px flex-1 bg-crema/30" />
                <span className="text-crema/60 text-[11px] tracking-[0.22em] uppercase font-mono">
                  Inversiones
                </span>
              </div>
            </>
          )}
        </div>

        {/* Nav links - pushed down with inline style */}
        <nav
          className={`flex-1 overflow-y-auto overflow-x-hidden ${collapsed ? 'px-2' : 'px-3'}`}
          style={{ paddingTop: collapsed ? 60 : 80 }}
        >
          {!collapsed && (
            <p className="px-4 pb-3 text-[10px] tracking-[0.22em] uppercase text-crema/40 font-mono">
              Mi cuenta
            </p>
          )}
          <div className="flex flex-col gap-3">
            {clientLinks.map((link) => (
              <SidebarLink key={link.to} {...link} collapsed={collapsed} />
            ))}
          </div>
        </nav>

        {/* Cerrar sesion */}
        <div className={`shrink-0 ${collapsed ? 'px-2 pb-2' : 'px-3 pb-3'}`}>
          <button className={`flex items-center gap-3 text-crema/50 hover:text-crema/80 text-sm transition-colors w-full rounded-lg py-2.5 ${
            collapsed ? 'justify-center px-2' : 'px-4'
          }`}>
            <LogOut size={18} strokeWidth={1.5} className="shrink-0" />
            {!collapsed && <span className="whitespace-nowrap">Cerrar sesion</span>}
          </button>
        </div>

        {/* User info + account switcher */}
        <div className={`border-t border-crema/10 shrink-0 relative ${collapsed ? 'px-2 py-3' : 'px-3 py-3'}`}>
          {collapsed ? (
            <div className="flex justify-center">
              <div className="w-9 h-9 rounded-full bg-salvia/30 flex items-center justify-center">
                <User size={18} className="text-crema/80" strokeWidth={1.5} />
              </div>
            </div>
          ) : (
            <>
              <button
                onClick={() => setAccountOpen(!accountOpen)}
                className="flex items-center gap-3 w-full rounded-lg px-2 py-2 hover:bg-white/5 transition-colors"
              >
                <div className="w-9 h-9 rounded-full bg-salvia/30 flex items-center justify-center shrink-0">
                  <User size={18} className="text-crema/80" strokeWidth={1.5} />
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-crema/90 text-sm font-medium truncate">
                    {user.full_name}
                  </p>
                  <p className="text-crema/50 text-[11px] font-mono tracking-wider">
                    N° {user.comitente_number}
                  </p>
                </div>
                <ChevronDown
                  size={14}
                  className={`text-crema/40 shrink-0 transition-transform ${accountOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {accountOpen && allCuentas.length > 0 && (
                <div
                  className="absolute bottom-full left-3 right-3 mb-1 rounded-lg overflow-hidden shadow-lg"
                  style={{ backgroundColor: '#162E22', border: '1px solid rgba(245,239,224,0.1)' }}
                >
                  <div style={{ padding: '6px 10px', borderBottom: '1px solid rgba(245,239,224,0.08)' }}>
                    <span style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(245,239,224,0.35)', fontFamily: 'IBM Plex Mono' }}>
                      Cambiar cuenta
                    </span>
                  </div>
                  <div style={{ maxHeight: 200, overflowY: 'auto' }}>
                    {allCuentas.map(cuenta => (
                      <button
                        key={cuenta.comitente_number}
                        onClick={() => {
                          switchCuenta(cuenta.comitente_number)
                          setAccountOpen(false)
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-white/5 transition-colors flex items-center gap-2"
                        style={{
                          backgroundColor: selectedCuenta?.comitente_number === cuenta.comitente_number
                            ? 'rgba(122,138,110,0.2)' : 'transparent',
                        }}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-crema/90 text-xs font-medium truncate">{cuenta.full_name}</p>
                          <p className="text-crema/40 font-mono" style={{ fontSize: 10 }}>
                            N° {cuenta.comitente_number}
                            {cuenta.plataforma && (
                              <span className="ml-1.5 text-crema/25">· {cuenta.plataforma}</span>
                            )}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </aside>

      {/* Sidebar - mobile */}
      <aside
        className={`lg:hidden fixed top-0 left-0 z-50 h-screen w-64 bg-bosque flex flex-col transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <button
          onClick={closeMobile}
          className="absolute top-4 right-4 text-crema/60 hover:text-crema"
        >
          <X size={20} />
        </button>
        <div className="px-6 pt-8 pb-6">
          <h1 className="font-serif italic text-crema text-4xl tracking-tight leading-none">
            Bambú
          </h1>
          <div className="flex items-center gap-2 mt-2">
            <div className="h-px flex-1 bg-crema/30" />
            <span className="text-crema/60 text-[11px] tracking-[0.22em] uppercase font-mono">
              Inversiones
            </span>
          </div>
        </div>
        <nav className="flex-1 px-3 pt-4 overflow-y-auto">
          <p className="px-4 pb-3 text-[10px] tracking-[0.22em] uppercase text-crema/40 font-mono">
            Mi cuenta
          </p>
          <div className="flex flex-col gap-3">
            {clientLinks.map((link) => (
              <SidebarLink key={link.to} {...link} collapsed={false} onClick={closeMobile} />
            ))}
          </div>
        </nav>
        <div className="px-3 pb-3">
          <button className="flex items-center gap-3 text-crema/50 hover:text-crema/80 text-sm transition-colors w-full rounded-lg px-4 py-2.5">
            <LogOut size={18} strokeWidth={1.5} />
            <span>Cerrar sesion</span>
          </button>
        </div>
        <div className="px-3 py-3 border-t border-crema/10">
          <select
            value={selectedCuenta?.comitente_number || ''}
            onChange={e => switchCuenta(parseInt(e.target.value))}
            className="w-full rounded-lg px-3 py-2 text-sm text-crema bg-white/5 border border-crema/10 font-mono appearance-none"
            style={{ backgroundImage: 'none' }}
          >
            {allCuentas.map(c => (
              <option key={c.comitente_number} value={c.comitente_number} style={{ color: '#1F3A2B' }}>
                {c.full_name} · N° {c.comitente_number}
              </option>
            ))}
          </select>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 overflow-hidden">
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

        <div style={{ padding: '28px 48px' }}>
          <Outlet />
        </div>
      </main>
    </div>
  )
}
