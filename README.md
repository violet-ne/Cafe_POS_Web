<<<<<<< HEAD
# Cafe_POS_Web
=======
# ☕ Cafe POS - Point of Sale System

A modern, responsive Cafe Point of Sale web application built with React and MySQL.

## Features

- 📦 Product catalog with category filtering (Coffee, Tea, Food, Juice)
- 🛒 Shopping cart with quantity management
- 💰 Payment processing with change calculation
- 📋 Order history with timestamps
- 🎨 Modern, touch-friendly UI for cashier screens
- 💾 MySQL database for persistent storage

## Project Structure

```
Cafe-POS-Web/
├── index.html              # HTML entry point
├── src/
│   ├── main.jsx            # React entry
│   ├── App.jsx             # Main UI component
│   ├── App.css             # Styles
│   └── products.js         # Product data
├── server/
│   └── index.js            # Express API server
├── database.sql            # MySQL schema
├── package.json
├── vite.config.js
└── .env                    # Environment config
```

## Prerequisites

- Node.js 18+
- MySQL Server
- npm or pnpm

## Database Setup

1. Install MySQL and create the database:
```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS cafe_pos_db;"
```

2. Import the schema:
```bash
npm run db:init
```

3. (Optional) Reset data:
```bash
npm run db:reset
```

## Development

```bash
cd Cafe-POS-Web

# Install dependencies
npm install

# Start development server (React + API)
npm run dev

# Or start just the API
npm run dev:api

# Open http://localhost:3000 in your browser
```

## Production Build

```bash
npm run build
npm run preview
```

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/products` - Get all products
- `GET /api/products/:category` - Get products by category
- `GET /api/categories` - Get all categories
- `GET /api/orders` - Get all orders
- `POST /api/orders` - Create a new order
- `POST /api/reset` - Reset order data

## Default Credentials

- MySQL: `root` / `root` (change in `.env` and `server/index.js`)
- API: No auth (add middleware for production)

## Screenshots

The UI features a two-column layout:
- **Left**: Product grid with emoji icons and category tabs
- **Right**: Shopping cart, payment input, and quick-pay buttons
- **Bottom**: Collapsible order history panel

## Customization

- Add products: Edit `src/products.js` (or use the API)
- Change colors: Edit `src/App.css` custom properties
- Add images: Replace emoji icons with actual images

## License

MIT
>>>>>>> def9a87 (Initial commit: Cafe POS web app with React and MySQL)
