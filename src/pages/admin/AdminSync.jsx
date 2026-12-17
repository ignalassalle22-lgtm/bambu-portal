import { useState } from 'react'
import { RefreshCw, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react'

export default function AdminSync() {
  const [sheetUrl, setSheetUrl] = useState('')
  const [syncing, setSyncing] = useState(false)
  const [result, setResult] = useState(null)

  const handleSync = async (e) => {
    e.preventDefault()
    setSyncing(true)
    setResult(null)

    // Simular sincronizacion
    setTimeout(() => {
      setSyncing(false)
      setResult({
        success: true,
        posiciones: 42,
        comitentes: 8,
        timestamp: new Date().toLocaleString('es-AR'),
      })
    }, 2500)
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-bosque tracking-tight">Sincronizar datos</h1>
        <p className="text-piedra text-sm mt-1">Importar posiciones desde Google Sheets</p>
      </div>

      {/* Instructions */}
      <div className="bg-salvia-50 rounded-2xl border border-salvia-200 p-6 mb-6">
        <h3 className="text-sm font-semibold text-bosque mb-2">Como funciona</h3>
        <ol className="text-sm text-tinta space-y-2 list-decimal list-inside">
          <li>Mantene tu Google Sheet con las posiciones de todos los comitentes</li>
          <li>
            Publica el sheet como CSV: <span className="font-mono text-xs">Archivo → Compartir → Publicar en web → CSV</span>
          </li>
          <li>Pega la URL del CSV publicado abajo</li>
          <li>Hace click en "Sincronizar" para importar los datos</li>
        </ol>
        <div className="mt-3 p-3 bg-white/60 rounded-xl">
          <p className="text-[10px] tracking-[0.22em] uppercase text-piedra font-mono mb-1">Columnas esperadas en el sheet</p>
          <p className="text-xs font-mono text-tinta">
            comitente | especie | ticker | cantidad | precio_compra | precio_actual | valor_actual | moneda | tipo
          </p>
        </div>
      </div>

      {/* Sync form */}
      <div className="bg-white/60 rounded-2xl border border-hueso/50 p-6 mb-6">
        <form onSubmit={handleSync} className="space-y-4">
          <div>
            <label className="text-[10px] tracking-[0.22em] uppercase text-piedra font-mono block mb-2">
              URL del Google Sheet (CSV publicado)
            </label>
            <input
              type="url"
              value={sheetUrl}
              onChange={e => setSheetUrl(e.target.value)}
              placeholder="https://docs.google.com/spreadsheets/d/.../pub?output=csv"
              className="w-full px-4 py-2.5 rounded-xl border border-hueso/60 bg-white/60 text-tinta font-mono text-sm focus:outline-none focus:border-bosque focus:ring-1 focus:ring-bosque/30 placeholder:text-piedra/40"
              required
            />
          </div>
          <button
            type="submit"
            disabled={syncing}
            className="inline-flex items-center gap-2 bg-bosque text-crema px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-bosque-700 transition-colors disabled:opacity-60"
          >
            <RefreshCw size={16} className={syncing ? 'animate-spin' : ''} />
            {syncing ? 'Sincronizando...' : 'Sincronizar ahora'}
          </button>
        </form>
      </div>

      {/* Result */}
      {result && (
        <div className={`rounded-2xl border p-6 ${
          result.success
            ? 'bg-salvia-50 border-salvia-200'
            : 'bg-terracota-50 border-terracota-200'
        }`}>
          <div className="flex items-center gap-3 mb-3">
            {result.success ? (
              <CheckCircle size={22} className="text-salvia-600" />
            ) : (
              <AlertCircle size={22} className="text-terracota" />
            )}
            <h3 className="text-sm font-semibold text-bosque">
              {result.success ? 'Sincronizacion exitosa' : 'Error en la sincronizacion'}
            </h3>
          </div>
          {result.success && (
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/60 rounded-xl p-3 text-center">
                <p className="text-2xl font-mono font-semibold text-tinta">{result.posiciones}</p>
                <p className="text-xs text-piedra">posiciones</p>
              </div>
              <div className="bg-white/60 rounded-xl p-3 text-center">
                <p className="text-2xl font-mono font-semibold text-tinta">{result.comitentes}</p>
                <p className="text-xs text-piedra">comitentes</p>
              </div>
              <div className="bg-white/60 rounded-xl p-3 text-center">
                <p className="text-sm font-mono font-medium text-tinta">{result.timestamp}</p>
                <p className="text-xs text-piedra">fecha/hora</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
