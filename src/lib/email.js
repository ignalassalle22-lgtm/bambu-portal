import emailjs from '@emailjs/browser'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export async function sendSolicitudEmail(solicitud, userName) {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    console.warn('EmailJS not configured, skipping email')
    return false
  }

  const tipoLabel = {
    retiro: 'Retiro de fondos',
    deposito: 'Aviso de deposito',
    consulta: 'Consulta general',
  }

  const params = {
    to_email: 'info.bambuinversiones@gmail.com',
    subject: `Nueva solicitud: ${tipoLabel[solicitud.tipo] || solicitud.tipo}`,
    cliente: userName,
    comitente: solicitud.comitente_number,
    tipo: tipoLabel[solicitud.tipo] || solicitud.tipo,
    monto: solicitud.monto ? `${solicitud.moneda} ${solicitud.monto}` : 'N/A',
    descripcion: solicitud.descripcion || 'Sin detalle',
    fecha: new Date().toLocaleString('es-AR'),
  }

  try {
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, params, PUBLIC_KEY)
    return true
  } catch (e) {
    console.error('Error sending email:', e)
    return false
  }
}
