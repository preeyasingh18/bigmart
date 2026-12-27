<img width="1917" height="803" alt="BigMart Screenshot" src="https://github.com/user-attachments/assets/3285983c-79ea-49fb-a20c-f2258ac8ff21" />

# BigMart — Full-Stack E-Commerce App

A responsive full-stack e-commerce web application built with **React (Vite)**, **Node.js**, **Express**, and **MongoDB Atlas**.

## Live Links
- **Live App (Vercel):** https://bigmart-store.vercel.app
- **Backend API (Render):** https://amazonclone-3au8.onrender.com
- **GitHub Repo:** https://github.com/preeyasingh18/bigmart

> **Note:** The backend runs on Render's free tier and sleeps after inactivity. On the first visit, please wait briefly and click **Try again** if products take a moment to load.

## Features
- **Storefront & Search:** Hero banner, category filters (All, Electronics, Accessories, Home, Lifestyle), instant header search synced to URL params, and skeleton loading states.
- **Product Details:** Dedicated `/products/:id` route with product info, pricing, star ratings, stock badge, specs, and animated **Add to Cart** feedback.
- **Authentication:** Signup, login, and logout using `bcryptjs` password hashing and `httpOnly` JWT cookies.
- **Persistent Cart:** Add, remove, and update item quantities (`+` / `-`) with live totals saved per user in MongoDB.
- **Checkout & Orders:** 3-step checkout (`Cart` → `Delivery details` → `Order placed`) with MongoDB order storage, automatic cart clearing, and Order ID confirmation (demo store—no real payments).

## Tech Stack
- **Frontend:** React, Vite, React Router, Axios, CSS
- **Backend:** Node.js, Express, Mongoose, JWT, bcryptjs, cookie-parser, cors, dotenv
- **Database:** MongoDB Atlas
- **Deployment:** Vercel (Frontend) & Render (Backend)

## Project Structure
```text
bigmart/
├── backend/       # Express API, Mongoose models, auth/cart/order routes, seed script
├── frontend/      # React + Vite app (components, context, pages, services, vercel.json)
└── package.json   # Root script to run frontend & backend together
