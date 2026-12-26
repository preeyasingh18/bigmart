# BigMart — Full-Stack E-Commerce Web Application

A full-stack e-commerce web application built from scratch using **React (Vite)**, **Node.js**, **Express**, and **MongoDB Atlas**. Features a modern, responsive storefront branded as **BigMart (BM)** with live product fetching, search and category filtering, secure authentication, a persistent shopping cart, and a dummy checkout flow.

## Live Links
- **Live Frontend (Vercel):** https://amazonclone-self-phi.vercel.app
- **Live Backend API (Render):** https://amazonclone-3au8.onrender.com
- **GitHub Repository:** https://github.com/preeyasingh18/amazonclone

> **Note:** The backend runs on Render's free tier and may spin down after inactivity. If products take a moment to load on your first visit, please wait briefly and click **Try again**.

---

## Implemented Features
- **Modern Storefront & Hero Banner:** Welcoming hero section with quick category chips, trust badges (delivery, secure checkout, returns, support), and a floating sticky navbar with the **BM** logo.
- **Product Listing, Search & Filters:** Fetches live products from MongoDB with shimmering **skeleton loading cards**, error-retry states, instant header **search** (synced to URL query params), and **category filters** (All, Electronics, Accessories, Home, Lifestyle).
- **Product Details Page:** Dedicated `/products/:id` route with a 2-column layout, product image, pricing, star ratings, stock indicator, sample specifications, and animated **Add to Cart** feedback (`Adding…` → `Added!`).
- **User Authentication:** Secure signup, login, and logout using `bcryptjs` password hashing and `httpOnly` JWT cookies.
- **Persistent Shopping Cart:** Add items, update quantities (`+` / `-`), remove items, and view live subtotals/totals—saved per user in MongoDB so the cart persists across refreshes.
- **3-Step Checkout & Order Confirmation:** Guided progress tracker (`Cart` → `Delivery details` → `Order placed`), delivery form with order summary, MongoDB order storage, automatic cart clearing, and an animated confirmation screen with a unique **Order ID** (demo store—no real payments).

---

## Tech Stack
- **Frontend:** React, Vite, React Router, Axios, CSS
- **Backend:** Node.js, Express, Mongoose, JSON Web Tokens (JWT), bcryptjs, cookie-parser, cors, dotenv
- **Database:** MongoDB Atlas
- **Deployment:** Vercel (Frontend) & Render (Backend)

---

## Project Structure
```text
Amazonclone/
├── backend/
│   ├── config/         # MongoDB connection setup (db.js)
│   ├── data/           # Sample product seed data (products.js)
│   ├── middleware/     # JWT cookie authentication middleware
│   ├── models/         # Mongoose schemas (Product, User, Cart, Order)
│   ├── routes/         # Express API routes (auth, cart, orders)
│   ├── utils/          # Cart calculation helpers
│   ├── seed.js         # Database seed script
│   ├── server.js       # Express app entry point
│   └── .env.example    # Sample backend environment variables
├── frontend/
│   ├── src/
│   │   ├── components/ # Hero, Footer, SearchBar, ProductCard, ProductCardSkeleton,
│   │   │               # AddToCartButton, RatingStars, CheckoutSteps, OrderSuccess, Icons
│   │   ├── context/    # Auth and Cart state providers
│   │   ├── data/       # Display metadata (productExtras.js)
│   │   ├── pages/      # ProductList, ProductDetails, Login, Signup, Cart, Checkout, NotFound
│   │   └── services/   # Axios API client (api.js)
│   ├── vercel.json     # SPA route rewrite rules
│   └── .env.example    # Sample frontend environment variable
└── package.json        # Root dev script running frontend & backend concurrently
```

---

## How to Run Locally

### 1. Clone the repository
```bash
git clone [https://github.com/preeyasingh18/amazonclone.git](https://github.com/preeyasingh18/amazonclone.git)
cd amazonclone
```

### 2. Configure Environment Variables
Create `backend/.env` (see `backend/.env.example`):
```env
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
JWT_SECRET=your_random_secret_key
CLIENT_URL=http://localhost:5173
```

Create `frontend/.env` (see `frontend/.env.example`):
```env
VITE_API_URL=http://localhost:5000
```

### 3. Install Dependencies & Seed Database
```bash
npm install
cd backend && npm install && npm run seed
cd ../frontend && npm install
```

### 4. Start Both Servers
From the root folder (`Amazonclone/`):
```bash
npm run dev
```
- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000

---

## Demo / Display-Only Notes
- Product ratings, review counts, specifications, warranties, stock labels, and payment badges are sample display data only (`frontend/src/data/productExtras.js`).
- The footer newsletter form and contact email are UI placeholders.
- Checkout records a dummy order in MongoDB—no real payment is processed.
