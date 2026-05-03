import { useEffect, useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
  onSearchOpen: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Navbar({ cartCount, onCartOpen, onSearchOpen, onNavigate, currentPage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: 'home', label: 'الرئيسية' },
    { href: 'shop', label: 'المتجر' },
    { href: 'shop?electronics', label: 'الإلكترونيات' },
    { href: 'shop?fashion', label: 'الأزياء' },
    { href: 'shop?flash', label: 'العروض ⚡' },
  ];

  return (
    <>
      <nav className={`falak-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          {/* Logo */}
          <a className="nav-logo" onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <ellipse cx="20" cy="20" rx="18" ry="7" stroke="url(#navG)" strokeWidth="1.5" fill="none" transform="rotate(-25 20 20)" />
              <circle cx="20" cy="20" r="10" fill="url(#navR)" />
              <text x="20" y="24" fontFamily="Tajawal" fontSize="10" fontWeight="900" fill="white" textAnchor="middle">ف</text>
              <defs>
                <linearGradient id="navG" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6C3FF5" />
                  <stop offset="100%" stopColor="#00D4FF" />
                </linearGradient>
                <radialGradient id="navR" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#9B6FF5" />
                  <stop offset="100%" stopColor="#4A1FB8" />
                </radialGradient>
              </defs>
            </svg>
            <div className="nav-wordmark">
              <span className="nav-wordmark-falak">فلك</span>
              <span className="nav-wordmark-store">STORE</span>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="nav-links">
            {navLinks.map(link => (
              <li key={link.href}>
                <a
                  onClick={() => onNavigate(link.href.split('?')[0])}
                  style={{ cursor: 'pointer', color: currentPage === link.href.split('?')[0] ? '#F0F4FF' : undefined }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="nav-actions">
            <button className="nav-icon-btn" onClick={() => onNavigate('wishlist')} title="المفضلة">♡</button>
            <button className="nav-icon-btn" onClick={onSearchOpen} title="بحث">🔍</button>
            <button className="nav-icon-btn" onClick={onCartOpen} title="السلة" style={{ position: 'relative' }}>
              🛒
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => onNavigate('account')}
            >
              حسابي
            </button>
            {/* Mobile hamburger */}
            <button
              className="nav-icon-btn nav-mobile-menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{ display: 'flex' }}
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mobile-menu">
          {navLinks.map(link => (
            <a
              key={link.href}
              onClick={() => { onNavigate(link.href.split('?')[0]); setMobileOpen(false); }}
              style={{ cursor: 'pointer' }}
            >
              {link.label}
            </a>
          ))}
          <a onClick={() => { onNavigate('account'); setMobileOpen(false); }} style={{ cursor: 'pointer' }}>حسابي</a>
          <a onClick={() => { onNavigate('wishlist'); setMobileOpen(false); }} style={{ cursor: 'pointer' }}>المفضلة ♡</a>
        </div>
      )}
    </>
  );
}
