import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Legend } from 'recharts'
import { Link } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { fmt, thDate, totals, sum, COLORS, thMonth } from '../services/utils'
export default function Dashboard() {
  const { tx, cats, loading } = useData()
  if (loading) return <p className="text-slate-500">กำลังโหลดข้อมูล...</p>
  const t = totals(tx)
  const catName = id => cats.find(c => c.id === id)?.name || 'ไม่ระบุ'
  const savingIds = cats.filter(c => c.isSaving).map(c => c.id)
  const saving = sum(tx.filter(x => x.type === 'expense' && savingIds.includes(x.categoryId)), x => x.amount)
  const byCat = Object.entries(tx.filter(x => x.type === 'expense').reduce((m, x) => { const n = catName(x.categoryId); m[n] = (m[n] || 0) + x.amount; return m }, {})).map(([name, value]) => ({ name, value }))
  const months = []
  const d = new Date()
  for (let i = 5; i >= 0; i--) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); months.push(`${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`) }
  const bars = months.map(m => { const r = totals(tx.filter(x => x.date.startsWith(m))); return { name: thMonth(m).replace(/ \d+$/, ''), รายรับ: r.income, รายจ่าย: r.expense } })
  const Card = ({ label, v, c }) => <div className="card"><div className="text-sm text-slate-500">{label}</div><div className={`text-xl font-bold ${c}`}>{fmt(v)}</div></div>
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card label="ยอดเงินคงเหลือ" v={t.balance} c={t.balance < 0 ? 'text-red-600' : 'text-emerald-700'} />
        <Card label="รายรับรวม" v={t.income} c="text-emerald-600" />
        <Card label="รายจ่ายรวม" v={t.expense} c="text-red-500" />
        <Card label="ยอดเงินออม" v={saving} c="text-blue-600" />
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card h-80"><h2 className="font-medium mb-2">สัดส่วนรายจ่ายตามหมวดหมู่</h2>
          {byCat.length ? <ResponsiveContainer width="100%" height="90%"><PieChart><Pie data={byCat} dataKey="value" nameKey="name" outerRadius={90} label={e => e.name}>{byCat.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip formatter={v => fmt(v)} /></PieChart></ResponsiveContainer> : <p className="text-slate-400 text-center mt-20">ยังไม่มีรายจ่าย</p>}
        </div>
        <div className="card h-80"><h2 className="font-medium mb-2">รายรับ vs รายจ่าย (6 เดือนล่าสุด)</h2>
          <ResponsiveContainer width="100%" height="90%"><BarChart data={bars}><XAxis dataKey="name" fontSize={11} /><YAxis fontSize={11} /><Tooltip formatter={v => fmt(v)} /><Legend /><Bar dataKey="รายรับ" fill="#10b981" /><Bar dataKey="รายจ่าย" fill="#ef4444" /></BarChart></ResponsiveContainer>
        </div>
      </div>
      <div className="card"><div className="flex justify-between mb-2"><h2 className="font-medium">รายการล่าสุด</h2><Link to="/history" className="text-sm text-emerald-700">ดูทั้งหมด</Link></div>
        {tx.length === 0 && <p className="text-slate-400">ยังไม่มีรายการ <Link to="/add" className="text-emerald-700">เพิ่มรายการแรก</Link></p>}
        {tx.slice(0, 5).map(x => <Row key={x.id} x={x} catName={catName} />)}
      </div>
    </div>
  )
}
export function Row({ x, catName, children }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0 gap-2">
      <div className="min-w-0"><div className="truncate">{x.note || (x.type === 'income' ? 'รายรับ' : 'รายจ่าย')}</div><div className="text-xs text-slate-400">{thDate(x.date)}{x.type === 'expense' && ' · ' + catName(x.categoryId)}</div></div>
      <div className="flex items-center gap-2 shrink-0"><span className={x.type === 'income' ? 'text-emerald-600 font-medium' : 'text-red-500 font-medium'}>{x.type === 'income' ? '+' : '-'}{fmt(x.amount)}</span>{children}</div>
    </div>
  )
}
