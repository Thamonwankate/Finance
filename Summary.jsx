import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useData } from '../context/DataContext'
import { fmt, ymd, parse, thDate, thMonth, totals } from '../services/utils'
import { Row } from './Dashboard'
const range = (mode, a) => {
  const d = parse(a)
  if (mode === 'day') return [a, a]
  if (mode === 'week') { const s = new Date(d); s.setDate(d.getDate() - ((d.getDay() + 6) % 7)); const e = new Date(s); e.setDate(s.getDate() + 6); return [ymd(s), ymd(e)] }
  return [ymd(new Date(d.getFullYear(), d.getMonth(), 1)), ymd(new Date(d.getFullYear(), d.getMonth() + 1, 0))]
}
export default function Summary() {
  const { tx, cats } = useData()
  const [mode, setMode] = useState('month')
  const [anchor, setAnchor] = useState(ymd(new Date()))
  const [s, e] = range(mode, anchor)
  const list = tx.filter(x => x.date >= s && x.date <= e)
  const t = totals(list)
  const shift = n => { const d = parse(anchor); if (mode === 'month') { d.setDate(1); d.setMonth(d.getMonth() + n) } else d.setDate(d.getDate() + n * (mode === 'week' ? 7 : 1)); setAnchor(ymd(d)) }
  const label = mode === 'day' ? thDate(s) : mode === 'week' ? `${thDate(s)} – ${thDate(e)}` : thMonth(s.slice(0, 7))
  const catName = id => cats.find(c => c.id === id)?.name || 'ไม่ระบุ'
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">สรุปรายรับ–รายจ่าย</h1>
      <div className="flex gap-2">{[['day', 'รายวัน'], ['week', 'รายสัปดาห์'], ['month', 'รายเดือน']].map(([v, l]) => <button key={v} onClick={() => setMode(v)} className={`px-4 py-2 rounded-xl ${mode === v ? 'bg-emerald-600 text-white' : 'bg-white border'}`}>{l}</button>)}</div>
      <div className="flex items-center justify-between card"><button onClick={() => shift(-1)} aria-label="ก่อนหน้า"><ChevronLeft /></button><span className="font-medium text-center">{label}</span><button onClick={() => shift(1)} aria-label="ถัดไป"><ChevronRight /></button></div>
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="card"><div className="text-xs text-slate-500">รายรับ</div><div className="font-bold text-emerald-600">{fmt(t.income)}</div></div>
        <div className="card"><div className="text-xs text-slate-500">รายจ่าย</div><div className="font-bold text-red-500">{fmt(t.expense)}</div></div>
        <div className="card"><div className="text-xs text-slate-500">คงเหลือ</div><div className="font-bold">{fmt(t.balance)}</div></div>
      </div>
      <div className="card">{list.length === 0 ? <p className="text-slate-400">ไม่มีรายการในช่วงเวลานี้</p> : list.map(x => <Row key={x.id} x={x} catName={catName} />)}</div>
    </div>
  )
}
