import { createContext, useContext, useState, useEffect } from 'react'
import { fetchCuentas, fetchPosiciones, fetchHistorial, fetchTiposCambio } from '../lib/sheets'
import { mockPositions, mockHistory, mockRequests, mockReports, CURRENT_USER } from '../lib/mockData'

const DataContext = createContext()

// Nombre del usuario logueado (sin auth, hardcodeado)
// Se usa para buscar TODOS sus comitentes en la hoja cuentas
const USER_NAME = 'nacho'

export function DataProvider({ children }) {
  const [user, setUser] = useState(CURRENT_USER)
  const [positions, setPositions] = useState([])
  const [history, setHistory] = useState([])
  const [requests] = useState(mockRequests)
  const [reports] = useState(mockReports)
  const [tiposCambio, setTiposCambio] = useState({ usd_mep: 0, usd_cable: 0 })
  const [loading, setLoading] = useState(true)
  const [dataSource, setDataSource] = useState('mock')

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        const [cuentas, posiciones, historial, rates] = await Promise.all([
          fetchCuentas(),
          fetchPosiciones(),
          fetchHistorial(),
          fetchTiposCambio(),
        ])

        if (rates.usd_mep > 0 || rates.usd_cable > 0) {
          setTiposCambio(rates)
        }

        // Buscar TODAS las cuentas del usuario (puede tener cocos + balanz)
        const misCuentas = cuentas.filter(c =>
          c.full_name.toLowerCase().includes(USER_NAME.toLowerCase())
        )
        const misComitentes = misCuentas.map(c => c.comitente_number)

        if (misCuentas.length > 0) {
          setUser({
            ...CURRENT_USER,
            full_name: misCuentas[0].full_name,
            comitente_number: misComitentes[0],
            comitentes: misComitentes,
          })
        }

        // Posiciones de TODOS los comitentes del usuario
        const misPosiciones = misComitentes.length > 0
          ? posiciones.filter(p => misComitentes.includes(p.comitente_number))
          : []

        if (misPosiciones.length > 0) {
          setPositions(misPosiciones)
          setDataSource('sheets')
        } else {
          setPositions(mockPositions)
          setDataSource('mock')
        }

        // Historial (por ahora usa el primer comitente)
        const miHistorial = misComitentes.length > 0
          ? historial.filter(h => misComitentes.includes(h.comitente_number))
          : []
        if (miHistorial.length > 0) {
          setHistory(miHistorial)
        } else {
          setHistory(mockHistory)
        }
      } catch (e) {
        console.error('Error loading sheets, using mock data:', e)
        setPositions(mockPositions)
        setHistory(mockHistory)
        setDataSource('mock')
      }
      setLoading(false)
    }
    loadData()
  }, [])

  return (
    <DataContext.Provider value={{
      user,
      positions,
      history,
      requests,
      reports,
      tiposCambio,
      loading,
      dataSource,
    }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}
