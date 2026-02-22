# 🔐 MERN Authentication System

A production-ready authentication system built using the MERN Stack (MongoDB, Express, React, Node.js).
This project demonstrates secure user authentication with JWT, protected routes, persistent login sessions, and a modern React dashboard.

---

## 🌐 Live Demo

Frontend (Vercel): https://mern-auth-jade-phi.vercel.app
Backend API (Render): https://mern-auth-rn2p.onrender.com

---

## 📁 Project Structure

```
mern-auth/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   └── authController.js   # Register, Login, GetMe, Logout logic
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT protect middleware
│   ├── models/
│   │   └── User.js             # Mongoose User schema
│   ├── routes/
│   │   └── authRoutes.js       # /api/auth/* routes
│   ├── server.js               # Express entry point
│   ├── .env.example            # Environment variable template
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── context/
    │   │   └── AuthContext.jsx  # Global auth state (React Context)
    │   ├── components/
    │   │   └── ProtectedRoute.jsx
    │   ├── pages/
    │   │   ├── Login.jsx / Login.module.css
    │   │   ├── Register.jsx / Register.module.css
    │   │   └── Dashboard.jsx / Dashboard.module.css
    │   ├── services/
    │   │   └── api.js           # Axios instance + interceptors
    │   ├── App.jsx              # Routes setup
    │   ├── main.jsx             # Entry point
    │   └── index.css            # Global reset + spinner
    ├── index.html
    ├── vite.config.js
    ├── .env.example
    └── package.json
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB)

---

### 1. Clone & Setup

```bash
git clone <your-repo-url>
cd mern-auth
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create your `.env` file:

```bash
cp .env.example .env
```

Edit `.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/mern-auth?retryWrites=true&w=majority
JWT_SECRET=pick_a_long_random_string_at_least_32_chars
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev       # Development (nodemon)
npm start         # Production
```

Backend runs at: `http://localhost:5000`

---

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create your `.env` file:

```bash
cp .env.example .env
```

Edit `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 🔌 API Endpoints

| Method | Endpoint            | Access    | Description              |
|--------|---------------------|-----------|--------------------------|
| POST   | /api/auth/register  | Public    | Register new user        |
| POST   | /api/auth/login     | Public    | Login, receive JWT       |
| GET    | /api/auth/me        | Protected | Get current user         |
| POST   | /api/auth/logout    | Protected | Logout (clears client)   |

### Example Request Bodies

**Register:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

**Login:**
```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

**Protected requests** require the header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Auth Flow

```
Register  →  Hash password (bcrypt, 12 rounds)  →  Save to MongoDB
              →  Generate JWT  →  Return token

Login     →  Find user by email  →  Compare password
              →  Generate JWT  →  Return token

Frontend  →  Store token in localStorage
              →  Attach to every request via Axios interceptor
              →  On 401 error → clear token → redirect to /login

/api/auth/me  →  Backend verifies JWT  →  Return user data
```

---

## 🌐 Deployment

### Backend → Render

1. Push code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your repo, set Root Directory to `backend`
4. Build Command: `npm install`
5. Start Command: `node server.js`
6. Add Environment Variables (same as `.env`), set `NODE_ENV=production`
7. Set `CLIENT_URL` to your Vercel frontend URL

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → New Project
2. Connect your repo, set Root Directory to `frontend`
3. Framework: Vite
4. Add Environment Variable: `VITE_API_URL=https://your-render-backend.onrender.com/api`
5. Deploy!

---

## 🛠️ Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, Vite, React Router v6     |
| Styling   | CSS Modules + Global CSS            |
| HTTP      | Axios (with interceptors)           |
| State     | React Context API                   |
| Backend   | Node.js, Express.js                 |
| Database  | MongoDB (Mongoose ODM)              |
| Auth      | JWT (jsonwebtoken), bcryptjs        |

---

## ✨ Features

- ✅ User registration with validation
- ✅ Secure login with bcrypt password comparison
- ✅ JWT token generation (7-day expiry)
- ✅ Protected route middleware
- ✅ Auto-persist login on page refresh
- ✅ Axios interceptors (auto-attach token, handle 401)
- ✅ Redirect unauthenticated users
- ✅ Clean logout (clears localStorage + server notified)
- ✅ Responsive UI with CSS Modules
- ✅ Proper error handling (client + server)
- ✅ Input validation (both ends)
- ✅ Deployment-ready (Render + Vercel)

---

## 👨‍💻 Author

JayaStack

Built as a full-stack portfolio project to demonstrate production-level MERN authentication and deployment workflow.


## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!