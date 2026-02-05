'use client';
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/orders')
      .then(res => res.json())
      .then(data => {
        setOrders(data);
        setLoading(false);
      });
  }, []);

  return (
    <main>
      <Navbar />
      <div className="container">
        <h1 style={{ marginBottom: '2rem' }}>Order History</h1>
        
        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}><div className="loader"></div></div>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No orders found.</div>
        ) : (
          orders.map(order => (
            <div key={order.id} className="order-row">
              <div className="order-header">
                <div>
                  <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Order #{order.id}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{new Date(order.created_at).toLocaleString()}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>${order.total.toFixed(2)}</div>
                  <span className="status-badge">{order.status}</span>
                </div>
              </div>
              
              <div style={{ marginTop: '1rem' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Items:</div>
                {order.items && order.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.25rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <span>{item.quantity}x {item.name}</span>
                    <span>${item.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Customer: {order.customer_name} ({order.customer_email})
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
