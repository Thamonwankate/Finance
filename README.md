# บัญชีรายรับ–รายจ่าย (React + Vite + Firebase + Netlify)

## 1) สร้าง Firebase Project + Authentication
1. ไปที่ https://console.firebase.google.com → **Add project**
2. เมนู **Build → Authentication → Get started → Sign-in method** เปิด **Email/Password**
3. (ถ้าต้องการลิงก์รีเซ็ตรหัสผ่านเป็นภาษาไทย) Authentication → Templates → เลือกภาษาไทย

## 2) สร้าง Firestore + ตั้งค่า Rules
1. **Build → Firestore Database → Create database** (เลือก Production mode และ region ใกล้ไทย เช่น asia-southeast1)
2. แท็บ **Rules** → คัดลอกเนื้อหาไฟล์ `firestore.rules` ไปวาง → **Publish**
3. ข้อมูลเก็บที่ `users/{uid}/transactions | categories | budgets` (แยกตาม UID)
4. ถ้า Firestore แจ้งให้สร้าง Index ให้กดลิงก์ในข้อความ error (Console เบราว์เซอร์)

## 3) ใส่ Firebase Config
Project settings → **Your apps → Web (</>)** → คัดลอกค่า config
```
cp .env.example .env     # แล้วกรอกค่าทั้ง 6 ตัว
npm install
npm run dev
```
**ข้อมูลที่ต้องกรอกเอง:** ค่า `VITE_FIREBASE_*` ทั้ง 6 ตัว (ไม่ต้องใช้ Service Account / Admin SDK)

## 4) Deploy บน Netlify
1. push โปรเจกต์ขึ้น GitHub
2. Netlify → **Add new site → Import from Git** → เลือก repo (build: `npm run build`, publish: `dist` — ตั้งไว้ใน `netlify.toml` แล้ว)
3. **Site configuration → Environment variables** ใส่ค่า `VITE_FIREBASE_*` ทั้ง 6 ตัว → Deploy
4. Firebase → Authentication → Settings → **Authorized domains** → เพิ่มโดเมน `xxx.netlify.app`
5. `netlify.toml` มี redirect `/* → /index.html` แล้ว รีเฟรชทุกหน้าได้ไม่เกิด 404

## 5) เช็กลิสต์ก่อนใช้งานจริง
- [ ] สมัคร / ออกจากระบบ / เข้าสู่ระบบ / ส่งอีเมลรีเซ็ตรหัสผ่านได้
- [ ] เพิ่ม–แก้ไข–ลบรายการ แล้ว Dashboard และกราฟอัปเดต
- [ ] รายจ่ายไม่เลือกหมวดหมู่ → บันทึกไม่ได้; จำนวน ≤ 0 → บันทึกไม่ได้
- [ ] รีเฟรชหน้า / เปิดจากอุปกรณ์อื่น ข้อมูลยังอยู่
- [ ] สมัครบัญชีที่ 2 แล้วต้องไม่เห็นข้อมูลของบัญชีแรก
- [ ] ตั้งงบ → progress bar และแจ้งเตือนเมื่อ ≥ 80% / เกินงบ
- [ ] เปิดบน iPhone / Android / Tablet / Desktop
- [ ] Rules ถูก Publish แล้ว และเพิ่ม Authorized domain แล้ว
