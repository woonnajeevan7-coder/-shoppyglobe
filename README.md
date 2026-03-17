# 🌍 ShoppyGlobe E-commerce Project

**GitHub Repository:** [https://github.com/woonnajeevan7-coder/-shoppyglobe](https://github.com/woonnajeevan7-coder/-shoppyglobe)

ShoppyGlobe is a full-stack e-commerce application built with a React/Vite frontend and a Node.js/Express backend running on MongoDB.

## 📁 Complete Project Structure

The project is structured into two main parts: the frontend (React/Vite) and the backend (Node/Express/MongoDB).

```text
shoppyglobe/
│
├── backend/                   # NodeJS + Express + MongoDB Backend API
│   ├── config/                # Database connection configuration
│   │   └── db.js              
│   ├── controllers/           # API Logic
│   │   ├── authController.js  # Registration & Login endpoints
│   │   ├── cartController.js  # Cart management (Add/Update/Remove)
│   │   └── productController.js # Product catalog endpoints
│   ├── middleware/            # Custom API middlewares
│   │   ├── authMiddleware.js  # JWT validation for protected routes
│   │   └── errorMiddleware.js # Global error handler
│   ├── models/                # Mongoose Database Schemas
│   │   ├── Cart.js            
│   │   ├── Product.js         
│   │   └── User.js            
│   ├── routes/                # API Route definitions
│   │   ├── authRoutes.js      
│   │   ├── cartRoutes.js      
│   │   └── productRoutes.js   
│   ├── .env                   # Environment variables (Mongo URI, Port, JWT Secret)
│   ├── package.json           # Backend dependencies
│   ├── seed.js                # Database seeder (loads initial products)
│   └── server.js              # Entry point for the backend server
│
├── public/                    # Static assets
├── src/                       # React Frontend Application
│   ├── assets/                
│   ├── components/            # Reusable UI components
│   ├── hooks/                 # Custom React Hooks
│   ├── pages/                 # Full page views
│   ├── App.jsx                # Main React App component
│   └── main.jsx               # React DOM rendering entry point
│
├── index.html                 # Main HTML file for Vite
├── package.json               # Frontend dependencies (React, Vite, Redux, React Router)
└── vite.config.js             # Vite configuration (includes proxy to backend)
```

## 🚀 How to Run the Project Locally

To run this full application, you need to start **both** the backend server and the frontend development server simultaneously in two separate terminals.

### 1️⃣ Start the Backend Server (Terminal 1)
The backend provides the API and connects to MongoDB. It runs on **Port 5000**.

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Initialize the database with sample products (optional):
   ```bash
   node seed.js
   ```
4. Start the server (using nodemon for hot-reloading):
   ```bash
   npm run dev
   ```
   *Expected Output: `Server running in development mode on port 5000` and `MongoDB Connected`.*

### 2️⃣ Start the Frontend Server (Terminal 2)
The frontend serves the React application using Vite. It runs on **Port 5173**.

1. Open a new terminal and stay in the root `shoppyglobe` folder.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *Expected Output: `VITE vX.X.X ready in XXX ms -> Local: http://localhost:5173/`.*

4. Click the link `http://localhost:5173/` to open the app in your browser!

---

## 🛠️ Technology Stack

**Frontend:**
- React.js (via Vite)
- Redux Toolkit (State Management)
- React Router DOM (Routing)

**Backend:**
- Node.js & Express.js (Server & API Routing)
- MongoDB & Mongoose (NoSQL Database & ORM)
- JSON Web Tokens (JWT) (Stateless Authentication)
- bcrypt (Password Hashing)

---

## 🔗 Backend API Endpoints Reference

All requests inside the frontend are automatically proxied to the backend via Vite.

### 🔐 Authentication
* `POST /api/auth/register` - Create a new user.
* `POST /api/auth/login` - Authenticate user and receive a JWT.

### 📦 Products (Public)
* `GET /api/products` - Returns a JSON array of all products.
* `GET /api/products/:id` - Returns JSON details for a specific product.

### 🛒 Shopping Cart (Protected Routes)
*These routes require an `Authorization: Bearer <token>` header.*

* `POST /api/cart` - Add an item to the cart.
* `PUT /api/cart/:id` - Update the quantity of a specific cart item.
* `DELETE /api/cart/:id` - Remove an item from the cart.

