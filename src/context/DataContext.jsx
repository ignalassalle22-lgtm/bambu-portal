import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { fetchCuentas, fetchPosiciones, fetchHistorial, fetchTiposCambio } from '../lib/sheets'
import { mockPositions, mockHistory, mockRequests, mockReports, CURRENT_USER } from '../lib/mockData'

const DataContext = createContext()

export function DataProvider({ children }) {
  const [allCuentas, setAllCuentas] = useState([])
  const [allPositions, setAllPositions] = useState([])
  const [allHistory, setAllHistory] = useState([])
  const [selectedCuenta, setSelectedCuenta] = useState(null)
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

        // Guardar todo
        const validCuentas = cuentas.filter(c => c.comitente_number > 0)
        setAllCuentas(validCuentas)
        setAllPositions(posiciones)
        setAllHistory(historial)

        // Seleccionar primera cuenta por defecto
        if (validCuentas.length > 0) {
          setSelectedCuenta(validCuentas[0])
          setDataSource('sheets')
        } else {
          setDataSource('mock')
        }
      } catch (e) {
        console.error('Error loading sheets, using mock data:', e)
        setDataSource('mock')
      }
      setLoading(false)
    }
    loadData()
  }, [])

  const switchCuenta = useCallback((comitente_number) => {
    const cuenta = allCuentas.find(c => c.comitente_number === comitente_number)
    if (cuenta) setSelectedCuenta(cuenta)
  }, [allCuentas])

  // Datos filtrados para la cuenta seleccionada
  const user = selectedCuenta
    ? {
        ...CURRENT_USER,
        full_name: selectedCuenta.full_name,
        comitente_number: selectedCuenta.comitente_number,
      }
    : CURRENT_USER

  const positions = selectedCuenta
    ? allPositions.filter(p => p.comitente_number === selectedCuenta.comitente_number)
    : dataSource === 'mock' ? mockPositions : []

  const history = selectedCuenta
    ? allHistory.filter(h => h.comitente_number === selectedCuenta.comitente_number)
    : dataSource === 'mock' ? mockHistory : []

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
      allCuentas,
      selectedCuenta,
      switchCuenta,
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
