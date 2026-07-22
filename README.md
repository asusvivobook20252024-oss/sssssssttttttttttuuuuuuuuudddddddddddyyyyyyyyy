# StudyZenith

**Reach Your Academic Zenith**

A complete production-ready educational platform with premium dark UI, full admin control, authentication, upload/download systems, and responsive design.

**Designed & Developed by Rajeev Kumar**  
Founder & Full Stack Developer — StudyZenith

---

## Features

### User Platform
- Landing page with unlimited platform cards
- Platform → Batch → Subject → Chapter hierarchy
- Professional video player (speed, resume, fullscreen, download)
- PDF viewer with download
- Notes viewer with print & download
- Download Center with history
- Global search (platforms, batches, subjects, chapters, lectures, PDFs, notes)
- User dashboard (continue learning, bookmarks, favourites, notifications)
- Authentication (login, signup, forgot password, OTP ready, Google ready)

### Admin Panel
- Complete website control — no coding required
- Platform, Batch, Subject, Chapter, Lecture CRUD
- Upload center (videos, PDFs, notes, DPP, assignments, practice sheets, resources, images, ZIP)
- User management with roles
- Notification management
- Download permission control (global, batch-wise, login required, limits)
- Website settings (logo, theme, footer, SEO, analytics)
- Activity logs & security dashboard

### Coming Soon (display only)
Live Classes, Live Chat, Android/iOS App, Teacher Panel, Parent Panel, Premium Membership, Push Notifications, Multi Language

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, React, Tailwind CSS, Framer Motion |
| Admin | Next.js 14, React, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Auth | JWT, bcrypt |
| Security | Helmet, Rate Limiting, RBAC |

---

## Project Structure

```
StudyZenith/
├── frontend/          # User-facing Next.js app (port 3000)
├── admin/             # Admin panel Next.js app (port 3001)
├── backend/           # Express API server (port 5000)
│   ├── config/        # Database & app configuration
│   ├── controllers/   # Route controllers
│   ├── middleware/    # Auth, upload, download control
│   ├── routes/        # API routes
│   └── utils/         # Helpers & JWT
├── database/          # studyzenith.sql (full import file)
├── studyzenith.sql    # Complete MySQL database (import this)
├── public/            # Static assets
├── uploads/           # Uploaded files
├── downloads/         # Download storage
├── .env.example       # Environment template
└── README.md
```

---

## Installation Guide

### Prerequisites
- Node.js 18+
- MySQL 8+
- npm or yarn

### Step 1: Clone & Install

```bash
cd StudyZenith
cp .env.example .env
npm run install:all
```

### Step 2: Configure Environment

Edit `.env` file with your MySQL credentials and JWT secret.

Also create:
- `frontend/.env.local` from `frontend/.env.local.example`
- `admin/.env.local` from `admin/.env.local.example`

### Step 3: Setup Database

```bash
mysql -u root -p < studyzenith.sql
npm run seed
```

### Step 4: Start Development Servers

```bash
npm run dev:backend    # Terminal 1 - API on :5000
npm run dev:frontend   # Terminal 2 - Frontend on :3000
npm run dev:admin      # Terminal 3 - Admin on :3001
```

### Access URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Admin Panel | http://localhost:3001 |
| API | http://localhost:5000/api/health |

### Default Admin Credentials

```
Email: admin@studyzenith.com
Password: Admin@123
```

---

## Deployment Guide

### Backend

```bash
cd backend && npm install --production
NODE_ENV=production node server.js
```

### Frontend & Admin

```bash
cd frontend && npm run build && npm start
cd admin && npm run build && npm start
```

### Production Checklist
- Set strong JWT_SECRET
- Configure production MySQL
- Enable HTTPS via Nginx reverse proxy
- Configure SMTP for email/OTP
- Set up database backups

---

## License

MIT License — Designed & Developed by Rajeev Kumar
