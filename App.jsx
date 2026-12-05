import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import { DataProvider } from './context/DataContext'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import TxForm from './pages/TxForm'
import History from './pages/History'
import Summary from './pages/Summary'
import Budget from './pages/Budget'
import Settings from './pages/Settings'

export default function App() {
  const { user, ready } = useAuth()
  if (!ready) return <div className="p-10 text-center text-slate-500">กำลังโหลด...</div>
  if (!user) return <Routes><Route path="*" element={<Login />} /></Routes>
  return (
    <DataProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<TxForm />} />
          <Route path="/add/:id" element={<TxForm />} />
          <Route path="/history" element={<History />} />
          <Route path="/summary" element={<Summary />} />
          <Route path="/budget" element={<Budget />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </DataProvider>
  )
}
