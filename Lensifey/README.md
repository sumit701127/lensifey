# Lensifey - Modern E-commerce Platform

Lensifey is a full-featured, modern E-commerce platform built with the MERN stack. It offers a seamless shopping experience with features like product discovery, wishlist management, secure payments, and a robust admin dashboard.

## 🚀 Key Features

- **User Authentication**: Secure login and registration with JWT and password encryption.
- **Product Management**: Browse products by categories, search, and detailed product views.
- **Wishlist**: Save favorite products for later.
- **Shopping Cart**: Manage items before checkout.
- **Order Management**: Comprehensive order tracking and history.
- **User Reviews**: Rate and review products.
- **Admin Dashboard**: Full control over products, orders, and users.
- **Secure Payments**: Integrated with Razorpay for safe transactions.
- **File Uploads**: Image handling for products and reviews using Multer.

## 🛠️ Tech Stack

### Frontend
- **React 19**: Modern UI library.
- **Vite**: Ultra-fast build tool.
- **Redux**: State management.
- **Tailwind CSS 4**: Utility-first styling.
- **React Router 7**: Declarative routing.
- **Lucide Icons & React Icons**: Sleek typography and iconography.
- **Slick Carousel**: Dynamic product sliders.

### Backend
- **Node.js & Express**: Scalable server-side logic.
- **MongoDB & Mongoose**: Flexible NoSQL database schema.
- **JWT (JSON Web Tokens)**: Secure stateless authentication.
- **Bcryptjs**: Password hashing.
- **Razorpay**: Indian payment gateway integration.
- **Multer**: Middleware for handling `multipart/form-data`.
- **Morgan**: HTTP request logger for development.

## 📂 Project Structure

```text
Lensifey/
├── backend/            # Express server and API logic
│   ├── config/         # Database and configuration files
│   ├── controllers/    # Request handlers
│   ├── middlewares/    # Custom Express middlewares
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API endpoint definitions
│   └── server.js      # Entry point
├── frontend/           # React/Vite application
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Main application views
│   │   ├── store/      # Redux state configuration
│   │   └── App.jsx     # Main entry component
│   └── vite.config.js  # Vite configuration
└── README.md           # Main documentation
```

## 🚥 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Atlas or Local)
- Razorpay Account (for payments)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/lensifey.git
   cd lensifey
   ```

2. **Backend Setup**:
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend/` directory and add:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   RAZORPAY_KEY_ID=your_key_id
   RAZORPAY_KEY_SECRET=your_key_secret
   ```

3. **Frontend Setup**:
   ```bash
   cd ../frontend
   npm install
   ```

### Running the App

1. **Start Backend**:
   ```bash
   cd backend
   npm run dev
   ```

2. **Start Frontend**:
   ```bash
   cd frontend
   npm run dev
   ```

## 📡 API Endpoints (Prefix: `/api/v1`)

- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /products` - Get all products
- `GET /products/:id` - Get product details
- `POST /orders` - Create a new order
- `GET /wishlist` - Get user wishlist
