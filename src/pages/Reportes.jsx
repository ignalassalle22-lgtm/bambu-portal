import { FileText, Download, Eye, Calendar } from 'lucide-react'
import { useData } from '../context/DataContext'
import { formatDateShort } from '../lib/utils'

export default function Reportes() {
  const { reports } = useData()

  const handleView = (report) => {
    window.open(`/reportes/${report.archivo}`, '_blank')
  }

  const handleDownload = (report) => {
    const a = document.createElement('a')
    a.href = `/reportes/${report.archivo}`
    a.download = report.archivo.split('/').pop()
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  // Agrupar por mes
  const grouped = reports.reduce((acc, r) => {
    const month = r.fecha.slice(0, 7) // YYYY-MM
    if (!acc[month]) acc[month] = []
    acc[month].push(r)
    return acc
  }, {})

  const months = Object.keys(grouped).sort().reverse()

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 600, color: '#1F3A2B', letterSpacing: '-0.02em' }}>Reportes</h1>
        <p style={{ color: '#8A8478', fontSize: 14, marginTop: 4 }}>Reportes semanales y mensuales de tu cartera</p>
      </div>

      {months.map(month => {
        const [year, m] = month.split('-')
        const monthName = new Date(parseInt(year), parseInt(m) - 1).toLocaleString('es-AR', { month: 'long' })

        return (
          <div key={month} style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#8A8478', fontFamily: 'IBM Plex Mono', marginBottom: 12, paddingLeft: 4 }}>
              <span style={{ textTransform: 'capitalize' }}>{monthName}</span> {year}
            </h2>
            <div className="space-y-2">
              {grouped[month].map((report, i) => (
                <div
                  key={`${report.archivo}-${i}`}
                  className="bg-white/60 rounded-2xl border border-hueso/50 p-5 flex items-center gap-4 hover:bg-white/80 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-terracota/10 flex items-center justify-center shrink-0">
                    <FileText size={22} className="text-terracota" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-tinta">{report.titulo}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar size={12} className="text-piedra" />
                      <span className="text-xs text-piedra font-mono">{formatDateShort(report.fecha)}</span>
                      <span style={{ fontSize: 10, color: 'rgba(138,132,120,0.5)', fontFamily: 'IBM Plex Mono', textTransform: 'uppercase', letterSpacing: '0.15em' }}>PDF</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleView(report)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-piedra hover:text-bosque bg-white border border-hueso/50 hover:border-hueso transition-colors"
                      title="Ver"
                    >
                      <Eye size={15} />
                      <span className="hidden sm:inline">Ver</span>
                    </button>
                    <button
                      onClick={() => handleDownload(report)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-bosque bg-crema hover:bg-hueso/40 border border-hueso/50 transition-colors group-hover:bg-bosque group-hover:text-crema"
                      title="Descargar"
                    >
                      <Download size={15} />
                      <span className="hidden sm:inline">Descargar</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}

      {reports.length === 0 && (
        <div className="bg-white/60 rounded-2xl border border-hueso/50 p-12 text-center">
          <FileText size={40} className="text-piedra/40 mx-auto mb-3" />
          <p className="text-piedra">No hay reportes disponibles todavia</p>
        </div>
      )}
    </div>
  )
}
