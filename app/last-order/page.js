'use client';
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Link from 'next/link';

export default function LastOrderPage() {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/orders')
      .then(res => res.json())
      .then(data => {
        // Data is sorted by newest first in db.js (unshift)
        if (data && data.length > 0) {
          setOrder(data[0]);
        }
        setLoading(false);
      });
  }, []);

  return (
    <main>
      <Navbar />
      <div className="container">
        <h1 style={{ marginBottom: '2rem' }}>Last Order</h1>
        
        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}><div className="loader"></div></div>
        ) : !order ? (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            <p>No orders found yet.</p>
            <Link href="/" className="btn" style={{ display: 'inline-block', marginTop: '1rem' }}>
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="order-row" style={{ maxWidth: '800px', margin: '0 auto', boxShadow: '0 0 50px -10px var(--primary-glow)' }}>
             <div className="order-header" style={{ borderBottomColor: 'var(--primary)' }}>
                <div>
                  <div style={{ fontWeight: 'bold', fontSize: '1.5rem', color: 'var(--primary)' }}>Order #{order.id}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>{new Date(order.created_at).toLocaleString()}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '2rem' }}>${order.total.toFixed(2)}</div>
                  <span className="status-badge" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>{order.status}</span>
                </div>
              </div>
              
              <div style={{ marginTop: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Items</h3>
                {order.items && order.items.map((item, idx) => (
                  <div key={idx} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    padding: '1rem', 
                    background: 'rgba(0,0,0,0.2)',
                    marginBottom: '0.5rem',
                    borderRadius: '8px'
                  }}>
                    <span style={{ fontWeight: 500 }}>{item.quantity}x {item.name}</span>
                    <span style={{ color: 'var(--text-muted)' }}>${item.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div style={{ marginTop: '2rem', padding: '1rem', background: 'var(--surface-hover)', borderRadius: '8px' }}>
                <h3 style={{ marginBottom: '0.5rem', fontSize: '1rem', color: 'var(--text-muted)' }}>Customer Details</h3>
                <div style={{ display: 'flex', gap: '2rem' }}>
                    <div>
                        <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem' }}>NAME</span>
                        {order.customer_name}
                    </div>
                    <div>
                        <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem' }}>EMAIL</span>
                        {order.customer_email}
                    </div>
                </div>
              </div>
          </div>
        )}
      </div>
    </main>
  );
}
