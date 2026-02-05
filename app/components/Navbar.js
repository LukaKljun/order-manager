'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar({ cartCount, onOpenCart }) {
  const pathname = usePathname();

  return (
    <nav className="navbar">
      <div className="logo">
        <Link href="/">
          Neon<span style={{ color: 'var(--primary)' }}>Market</span>
        </Link>
      </div>
      <div className="nav-links">
        <Link href="/" className={pathname === '/' ? 'active' : ''}>
          Shop
        </Link>
        <Link href="/orders" className={pathname === '/orders' ? 'active' : ''}>
          Orders
        </Link>
        <Link href="/last-order" className={pathname === '/last-order' ? 'active' : ''}>
          Last Order
        </Link>
        {onOpenCart && (
          <button onClick={onOpenCart} className="btn btn-secondary" style={{ marginLeft: '2rem' }}>
            Cart <span className="badge">{cartCount}</span>
          </button>
        )}
      </div>
    </nav>
  );
}
