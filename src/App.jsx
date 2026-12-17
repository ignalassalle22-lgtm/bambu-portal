import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Cartera from './pages/Cartera'
import Rendimientos from './pages/Rendimientos'
import Solicitudes from './pages/Solicitudes'
import Reportes from './pages/Reportes'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminUsers from './pages/admin/AdminUsers'
import AdminSync from './pages/admin/AdminSync'
import AdminReports from './pages/admin/AdminReports'
import AdminRequests from './pages/admin/AdminRequests'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="cartera" element={<Cartera />} />
          <Route path="rendimientos" element={<Rendimientos />} />
          <Route path="solicitudes" element={<Solicitudes />} />
          <Route path="reportes" element={<Reportes />} />
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="admin/usuarios" element={<AdminUsers />} />
          <Route path="admin/sync" element={<AdminSync />} />
          <Route path="admin/reportes" element={<AdminReports />} />
          <Route path="admin/solicitudes" element={<AdminRequests />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
