# Clinic Reservation System (Microservices)

## Deskripsi
Clinic Reservation System adalah aplikasi reservasi klinik berbasis
arsitektur microservices yang memungkinkan pengguna melakukan
registrasi, login, melihat layanan dan jadwal dokter, serta melakukan
reservasi. Admin dapat mengelola data layanan, jadwal, dan memantau
seluruh reservasi pengguna.

Aplikasi ini dibangun menggunakan Node.js, MySQL, Docker, dan
dideploy pada Microsoft Azure Virtual Machine.

---

## Arsitektur Sistem
Sistem terdiri dari tiga service utama:

1. **Auth Service**
   - Mengelola registrasi dan login pengguna
   - Menghasilkan JSON Web Token (JWT)
   - Mengatur role user dan admin

2. **Clinic Service**
   - Mengelola data layanan klinik (services)
   - Mengelola jadwal dokter (schedules)
   - Mengelola reservasi pengguna (reservations)

3. **Gateway / Frontend Service**
   - Bertindak sebagai API Gateway
   - Menghubungkan frontend dengan Auth Service dan Clinic Service
   - Menyediakan antarmuka web (UI) berbasis HTML, CSS, dan JavaScript

Seluruh service berjalan pada container Docker yang saling terhubung
melalui Docker network.

---

## Teknologi yang Digunakan
- Node.js (Express.js)
- MySQL
- Docker & Docker Compose
- JSON Web Token (JWT)
- HTML, CSS, JavaScript
- Microsoft Azure Virtual Machine (Ubuntu)

---

## Struktur Proyek
clinic-reservation-system
│
├── auth-service
│   ├── src
│   │   ├── controllers
│   │   │   └── authController.js
│   │   ├── middleware
│   │   │   └── authMiddleware.js
│   │   ├── routes
│   │   │   └── auth.js
│   │   ├── app.js
│   │   └── db.js
│   ├── .env
│   ├── Dockerfile
│   ├── package.json
│   └── schema.sql
│
├── clinic-service
│   ├── src
│   │   ├── middleware
│   │   │   └── authMiddleware.js
│   │   ├── routes
│   │   │   ├── services.js
│   │   │   ├── schedules.js
│   │   │   └── reservations.js
│   │   ├── app.js
│   │   └── db.js
│   ├── .env
│   ├── Dockerfile
│   ├── package.json
│   └── schema.sql
│
├── gateway-frontend
│   ├── public
│   │   ├── css
│   │   │   └── style.css
│   │   ├── js
│   │   │   ├── auth.js
│   │   │   ├── guard.js
│   │   │   ├── services.js
│   │   │   ├── schedules.js
│   │   │   └── reservations.js
│   │   ├── index.html
│   │   ├── login.html
│   │   ├── register.html
│   │   ├── dashboard.html
│   │   ├── services.html
│   │   ├── schedules.html
│   │   └── reservations.html
│   ├── src
│   │   └── app.js
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
├── azure-deployment-info.txt
├── generate-hash.js
└── README.md

---

## Fitur Aplikasi

### User
- Register
- Login
- Melihat layanan klinik
- Melihat jadwal dokter
- Membuat reservasi
- Melihat reservasi pribadi
- Logout

### Admin
- Login admin
- CRUD layanan klinik
- CRUD jadwal dokter
- Melihat seluruh reservasi pengguna
- Logout

---

## Role dan Hak Akses
Aplikasi menerapkan Role-Based Access Control (RBAC):

| Role  | Hak Akses |
|------|-----------|
| User | Melihat layanan & jadwal, membuat reservasi |
| Admin | Mengelola layanan, jadwal, dan seluruh reservasi |

Proteksi akses dilakukan menggunakan JWT dan middleware role.

---

## Endpoint API

### Auth Service
| Method | Endpoint | Deskripsi |
|------|---------|----------|
| POST | /auth/register | Registrasi user |
| POST | /auth/login | Login user/admin |

### Clinic Service – Services
| Method | Endpoint | Role |
|------|---------|------|
| GET | /api/services | User/Admin |
| POST | /api/services | Admin |
| DELETE | /api/services/:id | Admin |

### Clinic Service – Schedules
| Method | Endpoint | Role |
|------|---------|------|
| GET | /api/schedules | User/Admin |
| POST | /api/schedules | Admin |
| DELETE | /api/schedules/:id | Admin |

### Clinic Service – Reservations
| Method | Endpoint | Role |
|------|---------|------|
| POST | /api/reservations | User |
| GET | /api/reservations/my | User |
| GET | /api/reservations | Admin |
| PUT | /api/reservations/:id/cancel | User |

---

## Keamanan Sistem
- Autentikasi menggunakan JSON Web Token (JWT)
- Token disimpan di localStorage
- Middleware untuk validasi token
- Proteksi endpoint berbasis role
- Validasi input pada sisi frontend dan backend

---

## UI/UX (Antarmuka Pengguna)
Aplikasi menyediakan antarmuka web yang dapat diakses melalui browser
tanpa menggunakan Postman.

Karakteristik UI:
- Navigasi jelas
- Validasi input
- Pesan error dan sukses informatif
- Tampilan sederhana dan responsif

---

## Deployment ke Microsoft Azure

### Langkah Deployment
1. Membuat Azure Virtual Machine (Ubuntu)
2. Membuka port 22 (SSH) dan 8081 (Gateway)
3. Install Docker dan Docker Compose
4. Upload source code ke VM
5. Menjalankan container dengan perintah:
    docker compose build
    docker compose up -d
6. Aplikasi dapat diakses melalui IP publik Azure

---

## URL Aplikasi
- Gateway / Frontend  
`http://<IP_PUBLIC>:8081`
http://70.153.83.118:8081
- Health Check  
`http://<IP_PUBLIC>:8081/health`
http://70.153.83.118:8081/health
- Index
`http://70.153.83.118:8081/index.html`
---

## Kesimpulan
Clinic Reservation System berhasil diimplementasikan menggunakan
arsitektur microservices dengan pemisahan autentikasi dan logika bisnis.
Aplikasi berjalan di cloud Azure, memiliki keamanan berbasis JWT,
pembagian role yang jelas, serta antarmuka web yang dapat digunakan
langsung oleh pengguna.
