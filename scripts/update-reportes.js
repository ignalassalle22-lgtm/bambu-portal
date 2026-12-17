/**
 * Escanea public/reportes/{comitente}/ y genera index.json
 *
 * Estructura esperada:
 *   public/reportes/
 *     3272/
 *       3272-bl-industrial-2026-12-15.pdf
 *     366560/
 *       366560-neustadt-2026-12-15.pdf
 *
 * Nombre de archivo: {comitente}-{nombre}-{YYYY-MM-DD}.pdf
 *
 * Uso: node scripts/update-reportes.js
 */

const fs = require('fs')
const path = require('path')

const reportesDir = path.join(__dirname, '..', 'public', 'reportes')
const indexPath = path.join(reportesDir, 'index.json')

const reports = []

const dirs = fs.readdirSync(reportesDir, { withFileTypes: true })
  .filter(d => d.isDirectory())

for (const dir of dirs) {
  const comitente = parseInt(dir.name)
  if (isNaN(comitente)) continue

  const dirPath = path.join(reportesDir, dir.name)
  const files = fs.readdirSync(dirPath)
    .filter(f => f.toLowerCase().endsWith('.pdf'))

  for (const file of files) {
    const withoutExt = file.replace(/\.pdf$/i, '')

    // Extraer fecha YYYY-MM-DD del final del nombre
    const dateMatch = withoutExt.match(/(\d{4}-\d{2}-\d{2})$/)
    const fecha = dateMatch ? dateMatch[1] : ''

    // Extraer titulo: quitar comitente del inicio y fecha del final
    let titulo = withoutExt
    // Quitar prefijo "comitente-"
    titulo = titulo.replace(new RegExp(`^${comitente}-?`), '')
    // Quitar fecha del final
    if (fecha) titulo = titulo.replace(/-?\d{4}-\d{2}-\d{2}$/, '')
    // Limpiar guiones y capitalizar
    titulo = titulo
      .replace(/-/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
    if (titulo) {
      titulo = titulo.charAt(0).toUpperCase() + titulo.slice(1)
    } else {
      titulo = file
    }

    reports.push({
      comitente_number: comitente,
      titulo,
      fecha,
      archivo: `${dir.name}/${file}`,
    })
  }
}

// Ordenar por fecha descendente
reports.sort((a, b) => b.fecha.localeCompare(a.fecha))

fs.writeFileSync(indexPath, JSON.stringify(reports, null, 2))
console.log(`index.json actualizado: ${reports.length} reportes encontrados`)
if (reports.length > 0) {
  const comitentes = new Set(reports.map(r => r.comitente_number))
  console.log(`Comitentes: ${[...comitentes].join(', ')}`)
}
