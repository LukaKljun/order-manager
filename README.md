# NeonMarket — Order Management

A full-stack commerce prototype that connects a modern storefront to a lightweight order-processing backend. Built with Next.js, React and JavaScript, it demonstrates the complete workflow from browsing a product catalogue to submitting an order and inspecting the resulting record.

## What it demonstrates

| Capability | Implementation |
| --- | --- |
| Product catalogue | Dynamic product data loaded from a server-side API |
| Shopping cart | Client-side React state, item management and totals |
| Order processing | Checkout form, grouped line items and a JSON API |
| Order history | View stored orders, line items, totals, timestamps and status |
| Persistence | File-backed JSON storage with no external database required |

## Architecture

```mermaid
flowchart LR
    A["Storefront<br/>React UI"] --> B["GET /api/products"]
    A --> C["Cart + checkout"]
    C --> D["POST /api/orders"]
    E["Order history"] --> F["GET /api/orders"]
    B --> G["Storage adapter"]
    D --> G
    F --> G
    G <--> H[("data.json")]
```

The application uses the Next.js App Router to keep the frontend and API routes in a single codebase. A small storage adapter separates file persistence from the request handlers.

## Tech stack

- **Frontend:** Next.js 16, React 19, JavaScript and CSS
- **Backend:** Next.js Route Handlers (JSON over HTTP)
- **Data:** Node.js filesystem API and local JSON persistence

## Run locally

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/LukaKljun/order-manager.git
cd order-manager
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000).

### Try the order workflow

1. Browse the catalogue and add products to the cart.
2. Enter fictional customer information and submit an order.
3. Navigate to `/orders` to inspect the saved order.
4. Use the API endpoints to explore the underlying data.

## API overview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/products` | Read the product catalogue |
| GET | `/api/orders` | Read stored orders |
| POST | `/api/orders` | Create an order from customer information and line items |

## Project structure

```text
app/
├── page.js                  # Storefront, cart and checkout
├── orders/page.js           # Order history
├── components/Navbar.js    # Navigation
└── api/
    ├── products/route.js    # Product API
    └── orders/route.js      # Order API
lib/db.js                    # Local persistence adapter
data.json                    # Local dataset
```

## Prototype scope

This is a portfolio demonstration, not a production storefront. It intentionally uses local storage for a low-friction setup, does not process payments and does not implement authentication or production-grade order validation. Use fictional customer information only. A production version would require authenticated order access, server-side price validation, a transactional database and automated tests.

---

Built by [Luka Kljun](https://github.com/LukaKljun).
