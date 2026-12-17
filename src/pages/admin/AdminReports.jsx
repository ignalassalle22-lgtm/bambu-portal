import { useState } from 'react'
import { Upload, FileText, Calendar, Trash2 } from 'lucide-react'
import { mockAllUsers, mockReports } from '../../lib/mockData'
import { formatDateShort } from '../../lib/utils'

export default function AdminReports() {
  const [reports, setReports] = useState(mockReports)
  const [form, setForm] = useState({
    comitente_number: '',
    titulo: '',
    fecha: new Date().toISOString().split('T')[0],
    file: null,
  })
  const [uploading, setUploading] = useState(false)
  const [uploaded, setUploaded] = useState(false)

  const handleUpload = (e) => {
    e.preventDefault()
    setUploading(true)
    setTimeout(() => {
      const newReport = {
        id: `rep-${Date.now()}`,
        comitente_number: parseInt(form.comitente_number),
        titulo: form.titulo,
        fecha: form.fecha,
        archivo_path: `reports/${form.comitente_number}/${form.fecha}_${form.titulo}.pdf`,
      }
      setReports([newReport, ...reports])
      setUploading(false)
      setUploaded(true)
      setTimeout(() => setUploaded(false), 2500)
      setForm({ comitente_number: '', titulo: '', fecha: new Date().toISOString().split('T')[0], file: null })
    }, 1500)
  }

  const handleDelete = (id) => {
    setReports(reports.filter(r => r.id !== id))
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-bosque tracking-tight">Subir reportes</h1>
        <p className="text-piedra text-sm mt-1">Cargar PDFs semanales para cada comitente</p>
      </div>

      {/* Upload form */}
      <div className="bg-white/60 rounded-2xl border border-hueso/50 p-6 mb-8">
        <h3 className="text-sm font-semibold text-bosque mb-4">Nuevo reporte</h3>
        <form onSubmit={handleUpload} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-[10px] tracking-[0.22em] uppercase text-piedra font-mono block mb-1.5">
                Comitente
              </label>
              <select
                value={form.comitente_number}
                onChange={e => setForm(f => ({ ...f, comitente_number: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-hueso/60 bg-white/60 text-tinta text-sm focus:outline-none focus:border-bosque focus:ring-1 focus:ring-bosque/30"
                required
              >
                <option value="">Seleccionar...</option>
                {mockAllUsers.map(u => (
                  <option key={u.id} value={u.comitente_number}>
                    {u.comitente_number} — {u.full_name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[10px] tracking-[0.22em] uppercase text-piedra font-mono block mb-1.5">
                Titulo
              </label>
              <input
                type="text"
                value={form.titulo}
                onChange={e => setForm(f => ({ ...f, titulo: e.target.value }))}
                placeholder="Ej: Reporte Semanal - Semana 50"
                className="w-full px-4 py-2.5 rounded-xl border border-hueso/60 bg-white/60 text-tinta text-sm focus:outline-none focus:border-bosque focus:ring-1 focus:ring-bosque/30 placeholder:text-piedra/40"
                required
              />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.22em] uppercase text-piedra font-mono block mb-1.5">
                Fecha del reporte
              </label>
              <input
                type="date"
                value={form.fecha}
                onChange={e => setForm(f => ({ ...f, fecha: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-hueso/60 bg-white/60 text-tinta font-mono text-sm focus:outline-none focus:border-bosque focus:ring-1 focus:ring-bosque/30"
                required
              />
            </div>
          </div>

          {/* File upload */}
          <div>
            <label className="text-[10px] tracking-[0.22em] uppercase text-piedra font-mono block mb-1.5">
              Archivo PDF
            </label>
            <label className="flex items-center justify-center gap-3 px-6 py-8 rounded-xl border-2 border-dashed border-hueso/60 bg-crema/50 hover:border-salvia/60 hover:bg-salvia-50/30 transition-colors cursor-pointer">
              <Upload size={20} className="text-piedra" />
              <span className="text-sm text-piedra">
                {form.file ? form.file.name : 'Click para seleccionar PDF'}
              </span>
              <input
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={e => setForm(f => ({ ...f, file: e.target.files[0] }))}
              />
            </label>
          </div>

          <div className="flex items-center justify-between pt-2">
            {uploaded && (
              <span className="text-sm text-salvia-600 font-medium">Reporte subido exitosamente</span>
            )}
            <div className="ml-auto">
              <button
                type="submit"
                disabled={uploading}
                className="inline-flex items-center gap-2 bg-bosque text-crema px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-bosque-700 transition-colors disabled:opacity-60"
              >
                <Upload size={15} className={uploading ? 'animate-bounce' : ''} />
                {uploading ? 'Subiendo...' : 'Subir reporte'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Existing reports */}
      <div className="bg-white/60 rounded-2xl border border-hueso/50 overflow-hidden">
        <div className="px-6 py-4 border-b border-hueso/30">
          <h2 className="text-lg font-semibold text-bosque">Reportes existentes</h2>
          <p className="text-xs text-piedra mt-0.5">{reports.length} reportes cargados</p>
        </div>
        <div className="divide-y divide-hueso/20">
          {reports.map(report => (
            <div key={report.id} className="flex items-center gap-4 px-6 py-3.5 hover:bg-salvia-50/30 transition-colors">
              <FileText size={18} className="text-terracota shrink-0" strokeWidth={1.5} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-tinta">{report.titulo}</p>
                <p className="text-xs text-piedra font-mono">
                  Comitente {report.comitente_number} · {formatDateShort(report.fecha)}
                </p>
              </div>
              <button
                onClick={() => handleDelete(report.id)}
                className="p-2 text-piedra hover:text-terracota transition-colors rounded-lg hover:bg-terracota-50"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
