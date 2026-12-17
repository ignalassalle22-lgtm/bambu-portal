import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'

export function formatCurrency(amount, currency = 'ARS') {
  if (amount == null) return '-'
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function formatNumber(num, decimals = 2) {
  if (num == null) return '-'
  return new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num)
}

export function formatPercent(num) {
  if (num == null) return '-'
  const sign = num > 0 ? '+' : ''
  return `${sign}${num.toFixed(2)}%`
}

export function formatDate(dateStr) {
  if (!dateStr) return '-'
  const date = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr
  return format(date, "d 'de' MMMM, yyyy", { locale: es })
}

export function formatDateShort(dateStr) {
  if (!dateStr) return '-'
  const date = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr
  return format(date, 'dd/MM/yyyy')
}
