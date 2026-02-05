# NeonMarket - Order Management App

A futuristic order management system built with Next.js.

## Features

- **Storefront**: Browse high-tech products with a premium dark-mode UI.
- **Shopping Cart**: Add items, review total, and checkout.
- **Order Processing**: Simple checkout form to capture customer details.
- **Order History**: Admin view to list all placed orders with details.
- **Persistence**: Data is saved to `data.json` - no database setup required.

## Getting Started

1. Install dependencies (already done):
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `app/page.js`: Main shop interface.
- `app/orders/page.js`: Orders list.
- `app/api/*`: API endpoints for Products and Orders.
- `lib/db.js`: JSON database handler.
- `data.json`: Stores all products and orders.
