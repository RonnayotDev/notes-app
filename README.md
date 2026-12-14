## 🚀 Live Demo

- Frontend: https://notes-app-ruddy-one-44.vercel.app
- Backend API: https://notes-app-api-utqz.onrender.com/api/health

> Backend ใช้ Render แบบฟรี ถ้าไม่มีคนใช้ 15 นาทีจะหลับ ครั้งแรกที่เปิดอาจรอประมาณ 1 นาที

## 🛠 Deployment

| ส่วน | บริการ | Root Directory |
|---|---|---|
| Database (PostgreSQL) | Neon (Singapore) | - |
| Backend (Express) | Render Web Service (Singapore) | `server` |
| Frontend (React + Vite) | Vercel | `client` |

ทุกครั้งที่ push ขึ้น branch `master` ทั้ง Render และ Vercel จะ deploy ใหม่อัตโนมัติ

### Database (Neon)
สร้างตารางโดยรัน SQL สร้างตาราง `users` และ `notes` ใน SQL Editor ของ Neon

### Backend (Render)
- Build Command: `npm install`
- Start Command: `npm start`
- Environment Variables:
  - `DATABASE_URL` connection string จาก Neon (เชื่อมต่อแบบ SSL)
  - `JWT_SECRET` ค่าสุ่มยาวๆ ใช้เซ็น token
  - `CORS_ORIGIN` โดเมนของ Frontend (คั่นด้วย `,` ได้ถ้ามีหลายโดเมน)

### Frontend (Vercel)
- Framework Preset: Vite
- Environment Variables:
  - `VITE_API_URL` URL ของ Backend (ไม่มี `/` ปิดท้าย)
- `client/vercel.json` ส่งทุก path ไปที่ `index.html` เพื่อให้ React Router ทำงานตอนรีเฟรชหน้า

### รันในเครื่อง
- Backend: ก๊อป `server/.env.example` เป็น `server/.env` แล้วใส่ค่าของตัวเอง จากนั้น `cd server && npm run dev`
- Frontend: `cd client && npm run dev` (ถ้าไม่ตั้ง `VITE_API_URL` จะใช้ `http://localhost:5000`)