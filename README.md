# Lawyer Management System

Fullstack Lawyer Management System — React frontend (Vite) + Express + MongoDB.

Prereqs:
- Node.js 18+
- MongoDB (Atlas or local)

Setup (Windows PowerShell):

1. Backend
```powershell
cd "c:\Users\tejas\Tejas LMS\backend"
copy .env.example .env
# edit .env to set MONGO_URI
npm install
npm run dev
```

2. Frontend
```powershell
cd "c:\Users\tejas\Tejas LMS\frontend"
copy .env.example .env
# (edit VITE_API_URL if the API URL differs)
npm install
npm run dev
```

By default the API base is `http://localhost:5000/api` and frontend Vite runs at port 5173.

Useful files:
- [backend/server.js](backend/server.js)
- [backend/models/Lawyer.js](backend/models/Lawyer.js)
- [backend/routes/lawyers.js](backend/routes/lawyers.js)
- [frontend/src/App.jsx](frontend/src/App.jsx)
- [frontend/src/pages/Lawyers.jsx](frontend/src/pages/Lawyers.jsx)

Public registration is disabled by default. To create application users (lawyers/staff) either:

- Manually create a user in the database, or
- Temporarily enable public registration by setting `ALLOW_PUBLIC_REGISTER=true` in `backend/.env` and restart the backend server, then register using the frontend or POST to `/api/auth/register`.

Note: enabling public registration is not recommended for production.

If you want, I can run a local sanity check or add authentication and input validation next.
