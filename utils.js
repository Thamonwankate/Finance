export const fmt = n => '฿' + Number(n || 0).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const pad = n => String(n).padStart(2, '0')
export const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const today = () => ymd(new Date())
export const parse = s => new Date(s + 'T00:00:00')
export const thDate = s => parse(s).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' })
export const thMonth = m => new Date(m + '-01T00:00:00').toLocaleDateString('th-TH', { month: 'long', year: 'numeric' })
export const sum = (a, f) => a.reduce((s, x) => s + f(x), 0)
export const totals = a => {
  const income = sum(a.filter(t => t.type === 'income'), t => t.amount)
  const expense = sum(a.filter(t => t.type === 'expense'), t => t.amount)
  return { income, expense, balance: income - expense }
}
export const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ef4444', '#14b8a6', '#ec4899', '#64748b']
export const authErr = e => ({
  'auth/invalid-credential': 'อีเมลหรือรหัสผ่านไม่ถูกต้อง', 'auth/user-not-found': 'ไม่พบบัญชีนี้',
  'auth/wrong-password': 'รหัสผ่านไม่ถูกต้อง', 'auth/email-already-in-use': 'อีเมลนี้ถูกใช้งานแล้ว',
  'auth/weak-password': 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร', 'auth/invalid-email': 'รูปแบบอีเมลไม่ถูกต้อง',
  'auth/too-many-requests': 'ลองใหม่ภายหลัง (พยายามหลายครั้งเกินไป)', 'auth/network-request-failed': 'เครือข่ายขัดข้อง',
}[e.code] || 'เกิดข้อผิดพลาด: ' + (e.message || e.code))
