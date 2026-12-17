const SHEETS = {
  cuentas: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR3D4E84M0b2MiY2i0_mhYd3D7gz8b2zLKKjKS9kSSm2D7UwembpLNWzRZgZIPK78TrGwbAhJegF34-/pub?gid=0&single=true&output=csv',
  posiciones: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR3D4E84M0b2MiY2i0_mhYd3D7gz8b2zLKKjKS9kSSm2D7UwembpLNWzRZgZIPK78TrGwbAhJegF34-/pub?gid=1230617503&single=true&output=csv',
  historial: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR3D4E84M0b2MiY2i0_mhYd3D7gz8b2zLKKjKS9kSSm2D7UwembpLNWzRZgZIPK78TrGwbAhJegF34-/pub?gid=1806043005&single=true&output=csv',
}

function parseCSV(text) {
  const lines = text.trim().split('\n')
  if (lines.length < 2) return []
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase())
  return lines.slice(1).map(line => {
    const values = []
    let current = ''
    let inQuotes = false
    for (const char of line) {
      if (char === '"') { inQuotes = !inQuotes; continue }
      if (char === ',' && !inQuotes) { values.push(current.trim()); current = ''; continue }
      current += char
    }
    values.push(current.trim())
    const obj = {}
    headers.forEach((h, i) => { obj[h] = values[i] || '' })
    return obj
  }).filter(row => Object.values(row).some(v => v !== ''))
}

function toNumber(val) {
  if (!val) return 0
  const clean = val.replace(/[^\d.,-]/g, '').replace(',', '.')
  return parseFloat(clean) || 0
}

export async function fetchCuentas() {
  try {
    const res = await fetch(SHEETS.cuentas)
    const text = await res.text()
    return parseCSV(text).map(row => ({
      comitente_number: parseInt(row.comitente) || 0,
      full_name: row.nombre || '',
      plataforma: row.plataforma || '',
    }))
  } catch (e) {
    console.error('Error fetching cuentas:', e)
    return []
  }
}

export async function fetchPosiciones() {
  try {
    const res = await fetch(SHEETS.posiciones)
    const text = await res.text()
    return parseCSV(text).map((row, i) => ({
      id: `pos-${i}`,
      comitente_number: parseInt(row.comitente) || 0,
      ticker: row.ticker || '',
      especie: row.especie || '',
      cantidad: toNumber(row.cantidad),
      precio_compra: toNumber(row.precio_compra),
      precio_actual: toNumber(row.precio_actual),
      valor_actual: toNumber(row.valor_actual),
      moneda: (row.moneda || 'ARS').toUpperCase(),
      tipo: (row.tipo || '').toLowerCase(),
      fecha_actualizacion: new Date().toISOString().split('T')[0],
    }))
  } catch (e) {
    console.error('Error fetching posiciones:', e)
    return []
  }
}

export async function fetchHistorial() {
  try {
    const res = await fetch(SHEETS.historial)
    const text = await res.text()
    return parseCSV(text).map((row, i) => ({
      id: `h-${i}`,
      comitente_number: parseInt(row.comitente) || 0,
      fecha: row.fecha || '',
      valor_total_ars: toNumber(row.valor_ars),
      valor_total_usd: toNumber(row.valor_usd),
    }))
  } catch (e) {
    console.error('Error fetching historial:', e)
    return []
  }
}
