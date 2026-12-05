import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/Toast'
import { authErr } from '../services/utils'
export default function Login() {
  const { login, register, reset } = useAuth()
  const { toast } = useToast()
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async e => {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    try {
      if (mode === 'login') await login(email, pw)
      else if (mode === 'register') await register(email, pw)
      else { await reset(email); toast('ส่งอีเมลรีเซ็ตรหัสผ่านแล้ว กรุณาตรวจสอบกล่องจดหมาย'); setMode('login') }
    } catch (err) { toast(authErr(err), 'error') } finally { setBusy(false) }
  }
  const title = { login: 'เข้าสู่ระบบ', register: 'สมัครสมาชิก', reset: 'ลืมรหัสผ่าน' }[mode]
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4">
        <div className="text-center"><div className="text-3xl font-bold text-emerald-700">฿</div><h1 className="text-xl font-bold">{title}</h1></div>
        <input className="inp" type="email" placeholder="อีเมล" required value={email} onChange={e => setEmail(e.target.value)} />
        {mode !== 'reset' && <input className="inp" type="password" placeholder="รหัสผ่าน (อย่างน้อย 6 ตัว)" required minLength={6} value={pw} onChange={e => setPw(e.target.value)} />}
        <button className="btn w-full" disabled={busy}>{busy ? 'กำลังดำเนินการ...' : title}</button>
        <div className="text-sm text-center space-y-1 text-emerald-700">
          {mode !== 'login' && <div><button type="button" onClick={() => setMode('login')}>กลับไปเข้าสู่ระบบ</button></div>}
          {mode === 'login' && <><div><button type="button" onClick={() => setMode('register')}>ยังไม่มีบัญชี? สมัครสมาชิก</button></div><div><button type="button" onClick={() => setMode('reset')}>ลืมรหัสผ่าน?</button></div></>}
        </div>
      </form>
    </div>
  )
}
