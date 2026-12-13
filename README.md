# ServisIn API

Backend REST API untuk aplikasi ServisIn (aplikasi mobile pencatatan jadwal dan pemesanan jasa servis panggilan).

## 1. Teknologi
Node.js, Express, Sequelize, MySQL (XAMPP), JWT, bcrypt, multer

## 2. Cara Menjalankan
```bash
git clone https://github.com/devano2068/0219_API_ServisIn.git
cd 0219_API_ServisIn
npm install
cp .env.example .env     # lalu isi DB_* dan JWT_SECRET
```
Nyalakan MySQL di XAMPP, buat database `servisin_db`, lalu:
```bash
npm run dev              # server di http://localhost:3000
node src/seed.js         # membuat akun admin
```
Akun admin: `admin@servisin.com` / `admin123`

## 3. Daftar Endpoint
| Fitur | Endpoint | Akses |
|---|---|---|
| Register | `POST /api/auth/register` | Publik |
| Login | `POST /api/auth/login` | Publik |
| Logout, profil | `POST /api/auth/logout`, `GET /api/auth/me` | Login |
| Lihat jasa | `GET /api/services`, `GET /api/services/:id` | Login |
| Kelola jasa | `POST /api/services`, `PUT /api/services/:id`, `DELETE /api/services/:id` | ADMIN |
| Pesanan | `POST /api/bookings`, `GET /api/bookings`, `GET /api/bookings/:id` | Login |
| Ubah dan batal pesanan | `PUT /api/bookings/:id`, `PATCH /api/bookings/:id/cancel` | PELANGGAN |
| Tugaskan teknisi | `PATCH /api/bookings/:id/technician` | ADMIN |
| Bayar (upload bukti) | `POST /api/bookings/:id/payment` (form-data: `metode_pembayaran`, `bukti`) | PELANGGAN |
| Transaksi | `GET /api/transactions`, `GET /api/transactions/:id` | Login |
| Verifikasi pembayaran | `PATCH /api/transactions/:id/verify` | ADMIN |
| Teknisi | `GET /api/technicians`, `POST /api/technicians`, `PUT /api/technicians/:id` | ADMIN |

## 4. Dokumentasi
SRS ServisIn beserta Use Case, Activity Diagram, ERD, RAT, dan Kamus Data.

## 5. Progress Mingguan (Weekly Progress)
(diisi dari riwayat git commit)