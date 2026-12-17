import { createContext, useContext, useState, useEffect } from 'react'
import { fetchCuentas, fetchPosiciones, fetchHistorial } from '../lib/sheets'
import { mockPositions, mockHistory, mockRequests, mockReports, CURRENT_USER } from '../lib/mockData'

const DataContext = createContext()

// Comitente hardcodeado por ahora (sin auth)
const COMITENTE = 12345

export function DataProvider({ children }) {
  const [user, setUser] = useState(CURRENT_USER)
  const [positions, setPositions] = useState([])
  const [history, setHistory] = useState([])
  const [requests] = useState(mockRequests)
  const [reports] = useState(mockReports)
  const [loading, setLoading] = useState(true)
  const [dataSource, setDataSource] = useState('mock') // 'sheets' o 'mock'

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        const [cuentas, posiciones, historial] = await Promise.all([
          fetchCuentas(),
          fetchPosiciones(),
          fetchHistorial(),
        ])

        // Buscar usuario por comitente
        const cuenta = cuentas.find(c => c.comitente_number === COMITENTE)
        if (cuenta) {
          setUser({
            ...CURRENT_USER,
            full_name: cuenta.full_name,
            comitente_number: cuenta.comitente_number,
          })
        }

        // Posiciones del comitente
        const misPosiciones = posiciones.filter(p => p.comitente_number === COMITENTE)
        if (misPosiciones.length > 0) {
          setPositions(misPosiciones)
          setDataSource('sheets')
        } else {
          setPositions(mockPositions)
          setDataSource('mock')
        }

        // Historial del comitente
        const miHistorial = historial.filter(h => h.comitente_number === COMITENTE)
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
