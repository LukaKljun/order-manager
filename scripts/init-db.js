const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../data.json');

const initialData = {
  products: [
    { id: 1, name: 'Neon Cyber Headset', description: 'High-fidelity audio with glowing accents.', price: 199.99, image_url: 'https://placehold.co/400x300/1a1a2e/e94560?text=Headset' },
    { id: 2, name: 'Holographic Keyboard', description: 'Projection keyboard with tactile feedback.', price: 129.50, image_url: 'https://placehold.co/400x300/16213e/0f3460?text=Keyboard' },
    { id: 3, name: 'Quantum Mouse', description: 'Zero-latency wireless mouse.', price: 89.00, image_url: 'https://placehold.co/400x300/533483/e94560?text=Mouse' },
    { id: 4, name: 'ErgoChair 3000', description: 'Levitating ergonomic chair.', price: 899.00, image_url: 'https://placehold.co/400x300/0f3460/e94560?text=Chair' },
    { id: 5, name: 'Smart Coffee Mug', description: 'Keeps your brew at exact molecular temperature.', price: 49.99, image_url: 'https://placehold.co/400x300/1a1a2e/ffffff?text=Mug' },
    { id: 6, name: 'Drone Delivery Bot', description: 'Personal courier drone.', price: 450.00, image_url: 'https://placehold.co/400x300/000000/00ff00?text=Drone' }
  ],
  orders: []
};

console.log('Initializing JSON database...');
fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
console.log('Database initialized successfully.');
