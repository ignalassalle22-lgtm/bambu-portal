import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { fetchCuentas, fetchPosiciones, fetchHistorial, fetchTiposCambio, fetchReportes } from '../lib/sheets'
import { mockPositions, mockHistory, mockRequests, mockReports, CURRENT_USER } from '../lib/mockData'

const DataContext = createContext()

export function DataProvider({ children }) {
  const [allCuentas, setAllCuentas] = useState([])
  const [allPositions, setAllPositions] = useState([])
  const [allHistory, setAllHistory] = useState([])
  const [selectedCuenta, setSelectedCuenta] = useState(null)
  const [allReports, setAllReports] = useState([])
  const [requests] = useState(mockRequests)
  const [tiposCambio, setTiposCambio] = useState({ usd_mep: 0, usd_cable: 0 })
  const [loading, setLoading] = useState(true)
  const [dataSource, setDataSource] = useState('mock')

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        const [cuentas, posiciones, historial, rates, reportes] = await Promise.all([
          fetchCuentas(),
          fetchPosiciones(),
          fetchHistorial(),
          fetchTiposCambio(),
          fetchReportes(),
        ])

        if (rates.usd_mep > 0 || rates.usd_cable > 0) {
          setTiposCambio(rates)
        }

        // Armar lista de cuentas desde las posiciones reales
        const cuentasMap = new Map()
        posiciones.forEach(p => {
          if (p.comitente_number > 0 && !cuentasMap.has(p.comitente_number)) {
            cuentasMap.set(p.comitente_number, {
              comitente_number: p.comitente_number,
              full_name: p.titular || `Comitente ${p.comitente_number}`,
              plataforma: p.plataforma || '',
            })
          }
        })
        const cuentasFromPositions = Array.from(cuentasMap.values())
          .sort((a, b) => a.full_name.localeCompare(b.full_name))

        setAllCuentas(cuentasFromPositions)
        setAllPositions(posiciones)
        setAllHistory(historial)
        setAllReports(reportes)

        if (cuentasFromPositions.length > 0) {
          setSelectedCuenta(cuentasFromPositions[0])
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

  const reports = selectedCuenta
    ? allReports.filter(r => r.comitente_number === selectedCuenta.comitente_number)
    : dataSource === 'mock' ? mockReports : []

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
