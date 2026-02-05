'use client';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('cart'); // cart, form, success
  const [customer, setCustomer] = useState({ name: '', email: '' });
  const [ordering, setOrdering] = useState(false);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const addToCart = (product) => {
    setCart([...cart, { ...product, cartId: Date.now() }]);
    setIsCartOpen(true);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = async (e) => {
    e.preventDefault();
    setOrdering(true);

    // Group items for API
    const itemsMap = new Map();
    cart.forEach(p => {
      if (itemsMap.has(p.id)) {
        const item = itemsMap.get(p.id);
        item.quantity += 1;
      } else {
        itemsMap.set(p.id, { id: p.id, price: p.price, quantity: 1, name: p.name });
      }
    });
    
    const items = Array.from(itemsMap.values());

    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_name: customer.name,
        customer_email: customer.email,
        items
      })
    });

    if (res.ok) {
      setCheckoutStep('success');
      setCart([]);
    } else {
      alert('Error placing order');
    }
    setOrdering(false);
  };

  return (
    <main>
      <Navbar cartCount={cart.length} onOpenCart={() => setIsCartOpen(true)} />
      
      <div className="container">
        <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Future of Shopping
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Experience the next generation of commerce. Instant delivery via drone, quantum-secured transactions, and holographic support.
          </p>
        </header>

        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="card">
              <img src={product.image_url} alt={product.name} className="card-image" />
              <div className="card-content">
                <div className="card-title">{product.name}</div>
                <div className="card-desc">{product.description}</div>
                <div className="card-footer">
                  <span className="price">${product.price.toFixed(2)}</span>
                  <button className="btn" onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isCartOpen && (
        <div className="cart-overlay" onClick={(e) => e.target.className === 'cart-overlay' && setIsCartOpen(false)}>
          <div className="cart-sidebar">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2>Your Cart</h2>
              <button onClick={() => setIsCartOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text)', cursor: 'pointer', fontSize: '1.5rem' }}>&times;</button>
            </div>

            {cart.length === 0 ? (
              <div style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                Cart is empty
              </div>
            ) : checkoutStep === 'cart' ? (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.cartId} className="cart-item">
                      <div>
                        <div>{item.name}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>${item.price.toFixed(2)}</div>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.cartId)}
                        style={{ background: 'none', border: 'none', color: 'var(--secondary)', cursor: 'pointer', fontWeight: 'bold' }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 'bold' }}>
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <button className="btn" style={{ width: '100%' }} onClick={() => setCheckoutStep('form')}>
                    Checkout
                  </button>
                </div>
              </>
            ) : checkoutStep === 'form' ? (
              <form onSubmit={handleCheckout} style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <div className="form-group">
                  <label>Name</label>
                  <input required className="form-input" value={customer.name} onChange={e => setCustomer({...customer, name: e.target.value})} placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input required type="email" className="form-input" value={customer.email} onChange={e => setCustomer({...customer, email: e.target.value})} placeholder="john@example.com" />
                </div>
                
                <div style={{ marginTop: 'auto' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span>Total to pay</span>
                    <span style={{ fontWeight: 'bold' }}>${cartTotal.toFixed(2)}</span>
                  </div>
                  <button type="button" className="btn btn-secondary" onClick={() => setCheckoutStep('cart')} style={{ marginRight: '0.5rem' }}>Back</button>
                  <button type="submit" className="btn" disabled={ordering}>
                    {ordering ? 'Processing...' : 'Place Order'}
                  </button>
                </div>
              </form>
            ) : (
              <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
                <h3>Order Placed!</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Check the Orders page for status.</p>
                <button className="btn" onClick={() => { setIsCartOpen(false); setCheckoutStep('cart'); }}>Continue Shopping</button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
