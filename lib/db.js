import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data.json');

function readDb() {
  if (!fs.existsSync(DB_PATH)) {
    // Fallback if not initialized
    return { products: [], orders: [] };
  }
  const data = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

const db = {
  getProducts: () => readDb().products,
  getOrders: () => readDb().orders,
  createOrder: (orderData) => {
    const data = readDb();
    const newOrder = {
      id: Date.now(),
      ...orderData,
      created_at: new Date().toISOString(),
      status: 'pending'
    };
    // orderData should include items, customer_name, customer_email, total
    data.orders.unshift(newOrder);
    writeDb(data);
    return newOrder;
  }
};

export default db;
