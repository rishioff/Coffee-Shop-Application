# Coffee Shop Backend API

A comprehensive RESTful API for a coffee shop mobile application built with Node.js, Express, and MongoDB.

## 🚀 Features

- **Authentication & Authorization**: JWT-based auth with user registration and login
- **Product Management**: CRUD operations for coffee products with categories and sizes
- **Shopping Cart**: Add, update, remove items from cart
- **Order Management**: Create and track orders with multiple statuses
- **Favorites**: Save favorite coffee products
- **User Profile**: Manage user information and delivery addresses

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## 🔧 Installation

1. **Clone or navigate to the backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```

4. **Edit the `.env` file** with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/coffee-shop
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   NODE_ENV=development
   ```

5. **Start MongoDB** (if running locally):
   ```bash
   mongod
   ```

6. **Seed the database** with sample data:
   ```bash
   npm run seed
   ```

7. **Start the development server**:
   ```bash
   npm run dev
   ```

The API will be running at `http://localhost:5000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Products
- `GET /api/products` - Get all products (with optional filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Cart
- `GET /api/cart` - Get user cart (Protected)
- `POST /api/cart/items` - Add item to cart (Protected)
- `PUT /api/cart/items/:itemId` - Update cart item (Protected)
- `DELETE /api/cart/items/:itemId` - Remove item from cart (Protected)
- `DELETE /api/cart` - Clear cart (Protected)

### Orders
- `POST /api/orders` - Create new order (Protected)
- `GET /api/orders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get single order (Protected)
- `PUT /api/orders/:id/status` - Update order status (Admin only)
- `PUT /api/orders/:id/cancel` - Cancel order (Protected)

### Favorites
- `GET /api/favorites` - Get user favorites (Protected)
- `POST /api/favorites/:productId` - Add to favorites (Protected)
- `DELETE /api/favorites/:productId` - Remove from favorites (Protected)
- `POST /api/favorites/:productId/toggle` - Toggle favorite (Protected)

### User Profile
- `GET /api/users/profile` - Get user profile (Protected)
- `PUT /api/users/profile` - Update profile (Protected)
- `POST /api/users/addresses` - Add address (Protected)
- `PUT /api/users/addresses/:addressId` - Update address (Protected)
- `DELETE /api/users/addresses/:addressId` - Delete address (Protected)

## 🔐 Authentication

All protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_token>
```

## 📦 Sample Data

After running `npm run seed`, you'll have:
- 8 coffee products across different categories
- Admin user: `admin@coffeeshop.com` / `admin123`

## 🏗️ Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/             # Route controllers
│   ├── auth.controller.js
│   ├── cart.controller.js
│   ├── favorite.controller.js
│   ├── order.controller.js
│   ├── product.controller.js
│   └── user.controller.js
├── middleware/              # Custom middleware
│   └── auth.middleware.js
├── models/                  # Mongoose models
│   ├── Cart.model.js
│   ├── Favorite.model.js
│   ├── Order.model.js
│   ├── Product.model.js
│   └── User.model.js
├── routes/                  # API routes
│   ├── auth.routes.js
│   ├── cart.routes.js
│   ├── favorite.routes.js
│   ├── order.routes.js
│   ├── product.routes.js
│   └── user.routes.js
├── scripts/
│   └── seedData.js          # Database seeding script
├── .env.example             # Environment variables template
├── .gitignore
├── package.json
├── README.md
└── server.js                # Application entry point
```

## 🛠️ Development

Run in development mode with auto-reload:
```bash
npm run dev
```

Run in production mode:
```bash
npm start
```

## 🧪 Testing the API

You can test the API using:
- **Postman** or **Insomnia**
- **curl** commands
- Or integrate with your React Native frontend

Example login request:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@coffeeshop.com","password":"admin123"}'
```

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/coffee-shop |
| JWT_SECRET | Secret for JWT signing | (required) |
| NODE_ENV | Environment mode | development |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

MIT License - feel free to use this project for your own purposes.
