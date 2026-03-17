# 🛍️ ShoppyGlobe E-commerce Backend

A complete RESTful API built with **Node.js, Express.js, and MongoDB** for the ShoppyGlobe E-commerce platform.

## 🚀 Features
- **MVC Architecture** (Models, Views/Routes, Controllers)
- **Authentication & Authorization** using JSON Web Tokens (JWT)
- **Password Hashing** with `bcrypt`
- **Product Catalog APIs** (View all products, view single product)
- **Shopping Cart Management** (Add, update quantity, remove items via protected routes)
- **Global Error Handling** (Returns formatted JSON errors instead of HTML stack traces)

## 🛠️ Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** `jsonwebtoken` (JWT) and `bcrypt`

## 📂 Folder Structure
```text
backend/
├── config/
│   └── db.js                 # MongoDB connection snippet
├── controllers/
│   ├── authController.js     # User registration and login logic
│   ├── cartController.js     # Add, update, and remove items from the cart
│   └── productController.js  # Fetch all products and single product logic
├── middleware/
│   ├── authMiddleware.js     # JWT verification to protect cart routes
│   └── errorMiddleware.js    # Global error handler for returning JSON errors
├── models/
│   ├── Cart.js               # Mongoose schema for the shopping cart
│   ├── Product.js            # Mongoose schema for products
│   └── User.js               # Mongoose schema for users (includes password hashing)
├── routes/
│   ├── authRoutes.js         # Routes for /api/auth endpoints
│   ├── cartRoutes.js         # Routes for /api/cart endpoints
│   └── productRoutes.js      # Routes for /api/products endpoints
├── .env                      # Environment variables (Port, secrets, Mongo URI)
├── package.json              # Project dependencies and npm scripts
├── seed.js                   # Script to populate the database with sample products
└── server.js                 # Main Express application entry point
```

## ⚙️ Installation & Usage

1. **Clone the repository** (if applicable):
   ```bash
   git clone <your-repo-url>
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/shoppyglobe
   JWT_SECRET=supersecretjwtkey123
   ```

4. **Seed Sample Data (Optional):**
   Run the following command to populate MongoDB with sample electronic products:
   ```bash
   node seed.js
   ```

5. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   *The API will start running on `http://localhost:5000`.*

---

## 🔗 API Endpoints

### 🔐 Authentication
* `POST /api/auth/register` - Create a new user.
* `POST /api/auth/login` - Authenticate and return JWT token.

### 📦 Products (Public)
* `GET /api/products` - Fetch list of all products.
* `GET /api/products/:id` - Fetch details of single product.

### 🛒 Cart (Protected - Requires JWT)
> **Note:** These routes require an `Authorization` header containing `Bearer <your_token>`.

* `POST /api/cart` - Add a product to cart.
* `PUT /api/cart/:id` - Update quantity of a product in the cart.
* `DELETE /api/cart/:id` - Remove a product from the cart.
