<div align="center">

# 🌱 AgriXpert — Smart Farming Assistant & Direct Marketplace

**A full-stack Bengali-first mobile & web agriculture platform built with React Native (Expo Router), Node.js, Express.js, and MongoDB Atlas.**

![React Native](https://img.shields.io/badge/React%20Native-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo%20SDK%2054-000020?style=flat-square&logo=expo&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB%20Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT%20Auth-6d28d9?style=flat-square&logo=jsonwebtokens&logoColor=white)

### 🔗 Live Links
**[🌐 Live App](https://agrixpert-frontend.vercel.app/)** · **[⚡ Live API](https://agrixpert-backend.vercel.app/api/health)**

</div>

---

## ✨ Features

### 🔐 Authentication & Role-Based Access
- Separate **Farmer** and **Buyer** registration/login flows plus **Guest** browsing mode
- Password hashing with **`bcryptjs`** and **JWT authentication** (`7d` expiry)
- Protected routes with role-checking middleware (`protect`, `optionalAuth`, `requireRole`)
- Profile fetch & update (`GET /api/auth/me`, `PUT /api/auth/profile`)
- Cross-platform inline validation and error banners (works smoothly on both Mobile & Web)

### 🛒 Direct Agri Marketplace
- **Buyer:** Browse, search, filter by category/location, sort products, view details, add to cart, update quantities, and place orders (`Buy Now` or cart checkout)
- **Farmer:** Add new listings with image presets, view own products, toggle **Active / Paused**, delete listings, and manage incoming orders (**Accept → Processing → Shipped/Completed** or **Decline**)
- Unified MongoDB order lifecycle: `pending` → `processing` → `completed` (plus `declined` & `cancelled`)
- Per-user server-backed cart with local `AsyncStorage` caching for offline resilience

### 🤖 Smart Farming & Advisory Tools
- **Bengali AI Farming Chatbot (`POST /api/ai/chat`)** — Supports **Gemini API** (when `GEMINI_API_KEY` is configured) with a built-in Bengali agronomy knowledge-base fallback
- **Live Weather Alerts (`GET /api/weather?city=dhaka`)** — Powered by **Open-Meteo** (no API key required) for Bangladesh divisions with actionable Bengali farming advice
- **Crop Calendar & Tasks** — Track daily farming tasks via MongoDB (`/api/resources/tasks`)
- **Soil Guide, Learning Hub & Market Prices** — Database-backed guides, articles, videos, and crop price trends (`/api/resources/*`)

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React Native, Expo SDK 54, Expo Router, TypeScript/JavaScript, AsyncStorage |
| **Backend** | Node.js (ES Modules), Express.js, CORS, dotenv |
| **Database** | MongoDB Atlas (multi-database setup: `users_db`, `products_db`, `orders_db`), Mongoose |
| **Auth & Security** | JWT (`jsonwebtoken`), `bcryptjs`, role-based middleware, central error handler |
| **External APIs** | Open-Meteo (live weather), optional Google Gemini API (AI chat) |

---

## 📂 Project Structure

```text
AgriXpert/
├── backend/
│   ├── src/
│   │   ├── config/db.js              # Multi-DB MongoDB Atlas connections
│   │   ├── controllers/              # auth, product, order, ai, weather, resource
│   │   ├── middleware/               # JWT auth & central errorHandler
│   │   ├── models/                   # Farmer, Buyer, Product, CartItem, Order, Content, FarmingTask
│   │   ├── routes/                   # REST route modules
│   │   ├── seed.js                   # Idempotent sample data seeder
│   │   └── server.js                 # Express entrypoint
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── app/                          # Expo Router pages (Guest, Buyer, Farmer)
│   ├── assets/                       # Bundled icons & product images
│   ├── components/app/               # Main UI screens connected to live APIs
│   ├── constants/                    # api.ts, auth.ts, productImages.ts, notify.ts
│   └── package.json
├── .gitignore
└── README.md
```

---

## 🔌 API Endpoints

| Group | Method | Endpoint | Description |
| :--- | :--- | :--- | :--- |
| **Health** | `GET` | `/api/health` | API uptime & health status |
| **Auth** | `POST` | `/api/auth/register` | Register as `farmer` or `buyer` (returns JWT) |
| **Auth** | `POST` | `/api/auth/login` | Log in as `farmer` or `buyer` (returns JWT) |
| **Auth** | `GET` / `PUT` | `/api/auth/me` · `/profile` | Get or update logged-in user profile |
| **Products** | `GET` | `/api/products` | Browse/search/filter active products |
| **Products** | `GET` | `/api/products/mine` | Farmer's own product listings |
| **Products** | `POST` / `PUT` / `DELETE` | `/api/products` · `/:id` | Create, update/pause, or delete a product |
| **Cart** | `GET` / `POST` / `PUT` / `DELETE` | `/api/cart` · `/:id` | Manage per-user shopping cart |
| **Orders** | `POST` / `GET` | `/api/orders` · `/my` | Place order / list all or user orders |
| **Orders** | `PUT` | `/api/orders/:orderId/accept\|complete\|decline\|cancel` | Update order lifecycle status |
| **AI** | `POST` | `/api/ai/chat` | Bengali/English farming assistant (Gemini + KB fallback) |
| **Weather** | `GET` | `/api/weather?city=dhaka` | Live weather & Bengali farming advice |
| **Resources** | `GET` | `/api/resources/soil\|learn\|market-prices` | Soil guides, learning hub & market prices |
| **Tasks** | `GET` / `POST` / `PATCH` / `DELETE` | `/api/resources/tasks` · `/:id` | Crop calendar task management |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB Atlas](https://www.mongodb.com/atlas) account (or local MongoDB)
- [Expo Go](https://expo.dev/go) app (for testing on a physical phone)

### 1. Clone the repository
```bash
git clone https://github.com/adiba2003/AgriXpert.git
cd AgriXpert
```

### 2. Configure & run the Backend
```bash
cd backend
npm install
cp .env.example .env
```
Update `backend/.env` with your MongoDB URI (without a trailing `/` or `?retryWrites=...`), database names, and a strong `JWT_SECRET`:
```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net
USER_DB=users_db
PRODUCTS_DB=products_db
ORDERS_DB=orders_db
PORT=5000
JWT_SECRET=your-long-random-secret
# Optional for live Gemini AI responses:
# GEMINI_API_KEY=your-gemini-api-key
```
Seed sample products, soil guides, learning items, market prices, and default tasks:
```bash
npm run seed
npm run dev
```
The API will be available at **`http://localhost:5000`** (`/api/health` to verify).

### 3. Run the Frontend
Open a second terminal from the project root:
```bash
cd frontend
npm install
npx expo start
```
- Press **`w`** to open in your web browser, **or**
- Scan the QR code with **Expo Go** on your phone (connected to the same Wi-Fi).

> The frontend automatically detects your LAN IP via `frontend/constants/api.ts` — no hardcoded IP address needed. You can also override it with `EXPO_PUBLIC_API_URL`.

---

## 👩‍💻 Author

**Syeda Adiba Noshin**  
[Portfolio](https://portfolio-teal-eight-19.vercel.app/) · [GitHub](https://github.com/adiba2003) · [LinkedIn](https://www.linkedin.com/in/syeda-adiba-noshin-a0b6793a5/)
