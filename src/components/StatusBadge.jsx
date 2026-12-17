const styles = {
  pendiente: 'bg-ocre-100 text-ocre-600',
  en_proceso: 'bg-salvia-100 text-salvia-600',
  completada: 'bg-bosque-100 text-bosque-600',
  rechazada: 'bg-terracota-100 text-terracota-600',
}

const labels = {
  pendiente: 'Pendiente',
  en_proceso: 'En proceso',
  completada: 'Completada',
  rechazada: 'Rechazada',
}

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide ${
        styles[status] || 'bg-hueso text-piedra'
      }`}
    >
      {labels[status] || status}
    </span>
  )
}
