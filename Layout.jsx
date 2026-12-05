import { NavLink, Outlet } from 'react-router-dom'
import { LayoutDashboard, PlusCircle, History, BarChart3, Wallet, Settings, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
const items = [
  ['/', 'Dashboard', LayoutDashboard], ['/add', 'เพิ่มรายการ', PlusCircle], ['/history', 'ประวัติรายการ', History],
  ['/summary', 'สรุปรายรับ–รายจ่าย', BarChart3], ['/budget', 'งบประมาณ', Wallet], ['/settings', 'ตั้งค่า', Settings],
]
const cls = ({ isActive }) => isActive ? 'bg-emerald-50 text-emerald-700 font-medium' : 'text-slate-600 hover:bg-slate-100'
export default function Layout() {
  const { logout, user } = useAuth()
  return (
    <div className="min-h-screen md:flex">
      <aside className="hidden md:flex w-64 shrink-0 flex-col bg-white border-r border-slate-100 p-4 sticky top-0 h-screen">
        <div className="text-xl font-bold text-emerald-700 mb-1">฿ บัญชีของฉัน</div>
        <div className="text-xs text-slate-400 mb-6 truncate">{user.email}</div>
        <nav className="space-y-1 flex-1">
          {items.map(([to, label, Icon]) => <NavLink key={to} to={to} end={to === '/'} className={c => `flex items-center gap-3 px-3 py-2 rounded-xl ${cls(c)}`}><Icon size={18} />{label}</NavLink>)}
        </nav>
        <button onClick={logout} className="flex items-center gap-3 px-3 py-2 rounded-xl text-red-600 hover:bg-red-50"><LogOut size={18} />ออกจากระบบ</button>
      </aside>
      <div className="flex-1 min-w-0">
        <header className="md:hidden flex items-center justify-between bg-white border-b border-slate-100 px-4 py-3 sticky top-0 z-10">
          <span className="font-bold text-emerald-700">฿ บัญชีของฉัน</span>
          <div className="flex gap-3">
            <NavLink to="/settings" aria-label="ตั้งค่า"><Settings size={20} /></NavLink>
            <button onClick={logout} aria-label="ออกจากระบบ" className="text-red-600"><LogOut size={20} /></button>
          </div>
        </header>
        <main className="p-4 md:p-8 pb-24 md:pb-8 max-w-5xl mx-auto"><Outlet /></main>
        <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-100 grid grid-cols-5 z-10">
          {items.slice(0, 5).map(([to, label, Icon]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `flex flex-col items-center py-2 text-[10px] ${isActive ? 'text-emerald-700' : 'text-slate-500'}`}><Icon size={20} />{label.split('–')[0].slice(0, 8)}</NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}
