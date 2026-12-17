const SHEETS = {
  cuentas: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR3D4E84M0b2MiY2i0_mhYd3D7gz8b2zLKKjKS9kSSm2D7UwembpLNWzRZgZIPK78TrGwbAhJegF34-/pub?gid=0&single=true&output=csv',
  cocos: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR3D4E84M0b2MiY2i0_mhYd3D7gz8b2zLKKjKS9kSSm2D7UwembpLNWzRZgZIPK78TrGwbAhJegF34-/pub?gid=579141368&single=true&output=csv',
  balanz: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR3D4E84M0b2MiY2i0_mhYd3D7gz8b2zLKKjKS9kSSm2D7UwembpLNWzRZgZIPK78TrGwbAhJegF34-/pub?gid=1230617503&single=true&output=csv',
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
  let clean = val.replace(/[$"\s]/g, '')
  // Remove u$s prefix
  clean = clean.replace(/^u\$s/i, '')
  if (clean.includes('.') && clean.includes(',')) {
    clean = clean.replace(/,/g, '')
  } else if (clean.includes(',')) {
    const parts = clean.split(',')
    if (parts[parts.length - 1].length === 3 && parts.length > 1) {
      clean = clean.replace(/,/g, '')
    } else {
      clean = clean.replace(',', '.')
    }
  }
  return parseFloat(clean) || 0
}

// Detectar tipo de activo desde el nombre del instrumento (Cocos)
function detectTipoCocos(instrumento) {
  const lower = (instrumento || '').toLowerCase()
  if (lower.includes('cedear')) return 'cedear'
  if (lower.includes('money market') || lower.includes('clase a') || lower.includes('clase b') || lower.includes('multimercado') || lower.includes('opportunity') || lower.includes('corporativo')) return 'fci'
  if (lower.startsWith('dólar') || lower.startsWith('dolar') || lower === 'pesos' || lower.startsWith('pesos')) return 'moneda'
  if (lower.includes('regs') && lower.includes('%')) return 'bono'
  return 'accion'
}

// Mapear tipo de activo desde la columna de Balanz
function detectTipoBalanz(tipoActivo, instrumento) {
  const lower = (tipoActivo || '').toLowerCase()
  const instrLower = (instrumento || '').toLowerCase()
  if (lower.includes('cedear')) return 'cedear'
  if (lower.includes('fondos') || lower.includes('fci')) return 'fci'
  if (lower.includes('obligacion')) return 'bono'
  if (lower.includes('acciones')) return 'accion'
  if (instrLower.includes('dolar') || instrLower.includes('dólar') || instrLower.includes('peso')) return 'moneda'
  return 'otro'
}

export async function fetchCuentas() {
  try {
    const res = await fetch(SHEETS.cuentas)
    const text = await res.text()
    return parseCSV(text).map(row => ({
      comitente_number: parseInt(row.comitente) || 0,
      full_name: row.nombre || '',
      plataforma: (row.plataforma || '').toLowerCase().trim(),
    }))
  } catch (e) {
    console.error('Error fetching cuentas:', e)
    return []
  }
}

export async function fetchPosiciones() {
  try {
    const [cocosRes, balanzRes] = await Promise.all([
      fetch(SHEETS.cocos),
      fetch(SHEETS.balanz),
    ])
    const [cocosText, balanzText] = await Promise.all([
      cocosRes.text(),
      balanzRes.text(),
    ])

    const cocosRows = parseCSV(cocosText)
    const balanzRows = parseCSV(balanzText)

    // Parsear Cocos: tenencia = valor en USD
    const cocosPosiciones = cocosRows
      .filter(r => {
        const com = (r.comitente || '').toLowerCase()
        return com && com !== 'total' && com !== ''
      })
      .map((row, i) => {
        const nominales = toNumber(row.nominales)
        const tenencia = toNumber(row.tenencia)
        const precioCompra = toNumber(row.preciocompra)
        return {
          id: `cocos-${i}`,
          comitente_number: parseInt(row.comitente) || 0,
          titular: row.cuenta || '',
          ticker: row.ticker || '',
          instrumento: row.instrumento || '',
          cantidad: nominales,
          precio_compra: precioCompra,
          precio_actual: nominales > 0 ? tenencia / nominales : 0,
          valor_actual: tenencia,
          moneda: 'USD',
          tipo: detectTipoCocos(row.instrumento),
          plataforma: 'cocos',
          fecha_actualizacion: new Date().toISOString().split('T')[0],
        }
      })

    // Parsear Balanz: valuación (usd) = valor en USD
    const balanzPosiciones = balanzRows
      .filter(r => {
        const titular = (r.titular || '').toLowerCase()
        return r.comitente && !titular.startsWith('total')
      })
      .map((row, i) => {
        // Buscar la columna de valuación - puede tener acento o no
        const valuacionKey = Object.keys(row).find(k => k.includes('valuaci') && k.includes('usd'))
        const cantidadKey = Object.keys(row).find(k => k.includes('cantidad'))
        const precioKey = Object.keys(row).find(k => k.includes('precio de mercado'))
        const tipoKey = Object.keys(row).find(k => k.includes('tipo de activo'))

        return {
          id: `balanz-${i}`,
          comitente_number: parseInt(row.comitente) || 0,
          titular: row.titular || '',
          ticker: row.ticker === '(sin ticker)' ? 'CASH' : (row.ticker || ''),
          instrumento: row.instrumento || '',
          cantidad: toNumber(row[cantidadKey] || ''),
          precio_compra: 0,
          precio_actual: toNumber(row[precioKey] || ''),
          valor_actual: toNumber(row[valuacionKey] || ''),
          moneda: 'USD',
          tipo: detectTipoBalanz(row[tipoKey] || '', row.instrumento || ''),
          plataforma: 'balanz',
          fecha_actualizacion: new Date().toISOString().split('T')[0],
        }
      })

    return [...cocosPosiciones, ...balanzPosiciones]
  } catch (e) {
    console.error('Error fetching posiciones:', e)
    return []
  }
}

export async function fetchTiposCambio() {
  try {
    const res = await fetch(SHEETS.cuentas)
    const text = await res.text()
    const rows = parseCSV(text)
    const rates = { usd_mep: 0, usd_cable: 0 }
    rows.forEach(row => {
      const param = (row.parametro || '').trim().toLowerCase()
      if (param === 'usd_mep') rates.usd_mep = toNumber(row.valor)
      if (param === 'usd_cable') rates.usd_cable = toNumber(row.valor)
    })
    return rates
  } catch (e) {
    console.error('Error fetching tipos de cambio:', e)
    return { usd_mep: 0, usd_cable: 0 }
  }
}

export async function fetchReportes() {
  try {
    const res = await fetch('/reportes/index.json')
    if (!res.ok) return []
    return await res.json()
  } catch (e) {
    console.error('Error fetching reportes:', e)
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
