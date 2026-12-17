// Datos mock para desarrollo — se reemplazarán con Supabase
export const CURRENT_USER = {
  id: '1',
  full_name: 'Martín González',
  email: 'martin@ejemplo.com',
  comitente_number: 12345,
  role: 'admin', // 'admin' para ver todo durante desarrollo
}

export const mockPositions = [
  { id: '1', comitente_number: 12345, especie: 'Apple Inc.', ticker: 'AAPL', cantidad: 25, precio_compra: 142.50, precio_actual: 178.30, valor_actual: 4457.50, moneda: 'USD', tipo: 'cedear', fecha_actualizacion: '2026-12-13' },
  { id: '2', comitente_number: 12345, especie: 'Obligación Negociable YPF 2029', ticker: 'YCA6O', cantidad: 100, precio_compra: 95.20, precio_actual: 102.80, valor_actual: 10280.00, moneda: 'USD', tipo: 'bono', fecha_actualizacion: '2026-12-13' },
  { id: '3', comitente_number: 12345, especie: 'Galicia Clase A', ticker: 'GGAL', cantidad: 500, precio_compra: 5420.00, precio_actual: 6150.00, valor_actual: 3075000.00, moneda: 'ARS', tipo: 'accion', fecha_actualizacion: '2026-12-13' },
  { id: '4', comitente_number: 12345, especie: 'FCI Balanz Capital', ticker: 'BALCAP', cantidad: 1500.45, precio_compra: 1.00, precio_actual: 1.12, valor_actual: 1680.50, moneda: 'USD', tipo: 'fci', fecha_actualizacion: '2026-12-13' },
  { id: '5', comitente_number: 12345, especie: 'Bono del Tesoro T2X5', ticker: 'T2X5', cantidad: 200, precio_compra: 48500.00, precio_actual: 52300.00, valor_actual: 10460000.00, moneda: 'ARS', tipo: 'bono', fecha_actualizacion: '2026-12-13' },
  { id: '6', comitente_number: 12345, especie: 'Microsoft Corp.', ticker: 'MSFT', cantidad: 15, precio_compra: 310.00, precio_actual: 385.20, valor_actual: 5778.00, moneda: 'USD', tipo: 'cedear', fecha_actualizacion: '2026-12-13' },
  { id: '7', comitente_number: 12345, especie: 'Caucion Bursátil 7 días', ticker: 'CAUCION7', cantidad: 5000000, precio_compra: 1.00, precio_actual: 1.00, valor_actual: 5000000.00, moneda: 'ARS', tipo: 'caucion', fecha_actualizacion: '2026-12-13' },
  { id: '8', comitente_number: 12345, especie: 'MercadoLibre Inc.', ticker: 'MELI', cantidad: 5, precio_compra: 1250.00, precio_actual: 1680.40, valor_actual: 8402.00, moneda: 'USD', tipo: 'cedear', fecha_actualizacion: '2026-12-13' },
]

// Generar historial de 180 días
function generateHistory() {
  const history = []
  const baseARS = 15000000
  const baseUSD = 25000
  const today = new Date()

  for (let i = 180; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    if (date.getDay() === 0 || date.getDay() === 6) continue // skip weekends

    const noise = (Math.random() - 0.48) * 0.015
    const trend = (180 - i) / 180 * 0.18
    const factorARS = 1 + trend + noise
    const factorUSD = 1 + trend * 0.6 + (Math.random() - 0.48) * 0.008

    history.push({
      id: `h-${i}`,
      comitente_number: 12345,
      fecha: date.toISOString().split('T')[0],
      valor_total_ars: Math.round(baseARS * factorARS),
      valor_total_usd: Math.round(baseUSD * factorUSD * 100) / 100,
    })
  }
  return history
}

export const mockHistory = generateHistory()

export const mockRequests = [
  { id: 'r1', comitente_number: 12345, user_id: '1', tipo: 'retiro', monto: 500000, moneda: 'ARS', descripcion: 'Retiro parcial para gastos operativos', estado: 'completada', created_at: '2026-11-28T14:30:00' },
  { id: 'r2', comitente_number: 12345, user_id: '1', tipo: 'deposito', monto: 2000, moneda: 'USD', descripcion: 'Transferencia desde cuenta bancaria USD', estado: 'en_proceso', created_at: '2026-12-05T09:15:00' },
  { id: 'r3', comitente_number: 12345, user_id: '1', tipo: 'consulta', monto: null, moneda: null, descripcion: 'Consulta sobre vencimiento del bono T2X5 y opciones de reinversión', estado: 'pendiente', created_at: '2026-12-12T16:45:00' },
]

export const mockReports = [
  { id: 'rep1', comitente_number: 12345, titulo: 'Reporte Semanal - Semana 50', fecha: '2026-12-13', archivo_path: 'reports/12345/2026-12-13_semanal.pdf' },
  { id: 'rep2', comitente_number: 12345, titulo: 'Reporte Semanal - Semana 49', fecha: '2026-12-06', archivo_path: 'reports/12345/2026-12-06_semanal.pdf' },
  { id: 'rep3', comitente_number: 12345, titulo: 'Reporte Semanal - Semana 48', fecha: '2026-11-29', archivo_path: 'reports/12345/2026-11-29_semanal.pdf' },
  { id: 'rep4', comitente_number: 12345, titulo: 'Reporte Mensual - Noviembre', fecha: '2026-11-30', archivo_path: 'reports/12345/2026-11-30_mensual.pdf' },
  { id: 'rep5', comitente_number: 12345, titulo: 'Reporte Semanal - Semana 47', fecha: '2026-11-22', archivo_path: 'reports/12345/2026-11-22_semanal.pdf' },
]

// Datos mock para admin — todos los comitentes
export const mockAllUsers = [
  { id: '1', full_name: 'Martín González', email: 'martin@ejemplo.com', comitente_number: 12345, role: 'admin', created_at: '2026-01-15' },
  { id: '2', full_name: 'Carolina Méndez', email: 'carolina@ejemplo.com', comitente_number: 12346, role: 'client', created_at: '2026-03-20' },
  { id: '3', full_name: 'Roberto Fernández', email: 'roberto@ejemplo.com', comitente_number: 12347, role: 'client', created_at: '2026-05-10' },
  { id: '4', full_name: 'Lucía Pérez', email: 'lucia@ejemplo.com', comitente_number: 12348, role: 'client', created_at: '2026-06-01' },
  { id: '5', full_name: 'Andrés Silva', email: 'andres@ejemplo.com', comitente_number: 12349, role: 'client', created_at: '2026-08-15' },
]

export const mockAllRequests = [
  ...mockRequests,
  { id: 'r4', comitente_number: 12346, user_id: '2', tipo: 'retiro', monto: 1000000, moneda: 'ARS', descripcion: 'Retiro total cuenta ARS', estado: 'pendiente', created_at: '2026-12-14T10:00:00' },
  { id: 'r5', comitente_number: 12347, user_id: '3', tipo: 'deposito', monto: 5000, moneda: 'USD', descripcion: 'Depósito desde exterior', estado: 'pendiente', created_at: '2026-12-13T18:30:00' },
]
