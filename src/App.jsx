import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { DataProvider } from './context/DataContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Cartera from './pages/Cartera'
import Rendimientos from './pages/Rendimientos'
import Solicitudes from './pages/Solicitudes'
import Reportes from './pages/Reportes'

function App() {
  return (
    <DataProvider>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="cartera" element={<Cartera />} />
          <Route path="rendimientos" element={<Rendimientos />} />
          <Route path="solicitudes" element={<Solicitudes />} />
          <Route path="reportes" element={<Reportes />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
    </DataProvider>
  )
}

export default App
