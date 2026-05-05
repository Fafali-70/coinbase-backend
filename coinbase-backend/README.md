# Coinbase Clone – Backend API

A RESTful backend for the Coinbase Clone assignment, built with **Node.js**, **Express**, and **MongoDB**. Implements JWT-based authentication, a protected user profile endpoint, and full cryptocurrency CRUD/query functionality.

---

## 🗂 Project Structure

```
coinbase-backend/
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   ├── authController.js      # register, login, logout
│   ├── userController.js      # getProfile, updateProfile
│   └── cryptoController.js    # getAllCryptos, gainers, new, addCrypto
├── middleware/
│   └── auth.js                # JWT protect middleware
├── models/
│   ├── User.js                # User schema (name, email, password)
│   └── Crypto.js              # Crypto schema (name, symbol, price, …)
├── routes/
│   ├── authRoutes.js          # /register  /login  /logout
│   ├── userRoutes.js          # /profile
│   └── cryptoRoutes.js        # /crypto  /crypto/gainers  /crypto/new
├── seed.js                    # Seed the DB with sample crypto data
├── server.js                  # App entry point
├── .env.example               # Environment variable template
└── package.json
```

---

## ⚙️ Setup & Installation

### 1. Clone and install
```bash
git clone <your-repo-url>
cd coinbase-backend
npm install
```

### 2. Configure environment variables
```bash
cp .env.example .env
```
Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/coinbase-clone
JWT_SECRET=your_super_secret_key
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

### 3. (Optional) Seed the database
```bash
node seed.js
```

### 4. Run the server
```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

---

## 📡 API Reference

### Auth

| Method | Route       | Body                          | Description              |
|--------|-------------|-------------------------------|--------------------------|
| POST   | `/register` | `{ name, email, password }`   | Create a new account     |
| POST   | `/login`    | `{ email, password }`         | Login & receive JWT      |
| POST   | `/logout`   | —                             | Clear auth cookie        |

**Successful register/login response:**
```json
{
  "success": true,
  "message": "Login successful. Welcome back!",
  "token": "<jwt>",
  "user": { "id": "...", "name": "...", "email": "...", "createdAt": "..." }
}
```

---

### User Profile *(protected – requires JWT)*

| Method | Route      | Auth     | Description              |
|--------|------------|----------|--------------------------|
| GET    | `/profile` | ✅ JWT   | Get logged-in user info  |
| PUT    | `/profile` | ✅ JWT   | Update name / avatar     |

Send the JWT either as an **HTTP-only cookie** (`token`) or in the `Authorization: Bearer <token>` header.

**Response:**
```json
{
  "success": true,
  "user": { "id": "...", "name": "...", "email": "...", "createdAt": "..." }
}
```

---

### Cryptocurrency

| Method | Route             | Description                              |
|--------|-------------------|------------------------------------------|
| GET    | `/crypto`         | All cryptocurrencies                     |
| GET    | `/crypto/gainers` | Top gainers (sorted by 24h change desc)  |
| GET    | `/crypto/new`     | Newest listings (sorted by listedAt desc)|
| POST   | `/crypto`         | Add a new cryptocurrency                 |

**POST `/crypto` body:**
```json
{
  "name": "Solana",
  "symbol": "SOL",
  "price": 178.3,
  "image": "https://...",
  "change24h": 5.62
}
```

---

## 🔐 Authentication Flow

1. **Register** → server hashes password with bcrypt, saves user, returns JWT in HTTP-only cookie + response body.
2. **Login** → server verifies credentials, returns JWT in HTTP-only cookie + response body.
3. **Protected routes** → middleware reads cookie (or `Authorization` header), verifies JWT, attaches `req.user`.
4. **Logout** → clears the cookie by setting it to expire immediately.

---

## 🚀 Deploying to Render

1. Push code to GitHub.
2. Create a new **Web Service** on [render.com](https://render.com).
3. Set **Build Command**: `npm install`
4. Set **Start Command**: `node server.js`
5. Add environment variables in Render's dashboard (from `.env.example`).
6. Set `NODE_ENV=production` and update `CLIENT_URL` to your deployed frontend URL.

---

## 🌐 Frontend Integration Tips

```javascript
// Login example (fetch)
const res = await fetch("https://your-backend.onrender.com/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  credentials: "include",  // ← sends/receives HTTP-only cookie
  body: JSON.stringify({ email, password }),
});
const data = await res.json();
if (data.success) {
  // Redirect to homepage
  window.location.href = "/";
}

// Protected profile fetch
const res = await fetch("https://your-backend.onrender.com/profile", {
  credentials: "include",  // ← sends cookie automatically
});
if (res.status === 401) {
  window.location.href = "/login";  // redirect if not authenticated
}
```

---

## 🛡️ Error Responses

All errors follow this format:
```json
{ "success": false, "message": "Human-readable error description." }
```

| Status | Meaning                         |
|--------|---------------------------------|
| 400    | Bad request / validation error  |
| 401    | Unauthenticated                 |
| 404    | Resource not found              |
| 500    | Internal server error           |
