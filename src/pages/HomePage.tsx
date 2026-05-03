import { useEffect, useRef, useState } from 'react';
import { products, Product } from '../data/products';
import ProductCard from '../components/ProductCard';

interface HomePageProps {
  onAddToCart: (product: Product) => void;
  wishlist: number[];
  onToggleWishlist: (id: number) => void;
  onNavigate: (page: string, id?: number) => void;
}

function useCountdown(endTime: Date) {
  const [time, setTime] = useState({ h: '00', m: '00', s: '00' });

  useEffect(() => {
    const update = () => {
      const dist = endTime.getTime() - Date.now();
      if (dist <= 0) { setTime({ h: '00', m: '00', s: '00' }); return; }
      setTime({
        h: String(Math.floor((dist / 3600000) % 24)).padStart(2, '0'),
        m: String(Math.floor((dist / 60000) % 60)).padStart(2, '0'),
        s: String(Math.floor((dist / 1000) % 60)).padStart(2, '0'),
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [endTime]);

  return time;
}

function RevealSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transitionDelay = `${delay}ms`;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible'); },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return <div ref={ref} className="reveal">{children}</div>;
}

export default function HomePage({ onAddToCart, wishlist, onToggleWishlist, onNavigate }: HomePageProps) {
  const flashSaleEnd = useRef(new Date(Date.now() + 2 * 3600000 + 34 * 60000 + 17000));
  const countdown = useCountdown(flashSaleEnd.current);

  const flashProducts = products.filter(p => p.isFlashSale).slice(0, 4);
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 8);

  return (
    <>
      {/* HERO */}
      <section className="falak-hero" id="hero">
        <div className="hero-content">
          {/* Left Text */}
          <div className="hero-text">
            <div className="hero-eyebrow">
              <div className="hero-eyebrow-dot" />
              ✦ منصة التسوق الكونية الأولى
            </div>
            <h1 className="hero-headline">
              اكتشف <span className="gradient-text">عالمك</span><br />في فلك ستور
            </h1>
            <p className="hero-subheadline">
              مليون منتج يدور في فلكك — تجربة تسوق راقية، شحن سريع، وأسعار لا تُصدَّق.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary btn-lg" onClick={() => onNavigate('shop')}>
                🚀 تسوق الآن
              </button>
              <button className="btn btn-secondary" onClick={() => onNavigate('shop')}>
                استكشف التصنيفات
              </button>
            </div>
            <div className="hero-trust">
              <div className="trust-item"><span>✦</span> شحن مجاني +300 ريال</div>
              <div className="trust-item"><span>✦</span> إرجاع 30 يوم</div>
              <div className="trust-item"><span>✦</span> +2M عميل سعيد</div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="hero-visual">
            {/* Planet */}
            <div className="hero-planet">
              <div className="planet-shine" />
            </div>

            {/* SVG Orbit */}
            <svg style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', animation: 'orbit-spin 8s linear infinite' }} width="320" height="320" viewBox="0 0 320 320" fill="none">
              <ellipse cx="160" cy="160" rx="155" ry="60" stroke="url(#ob1)" strokeWidth="1.5" />
              <circle r="8" fill="#6C3FF5">
                <animateMotion dur="8s" repeatCount="indefinite">
                  <mpath href="#orb1" />
                </animateMotion>
              </circle>
              <path id="orb1" d="M160,160 m-155,0 a155,60 0 1,1 310,0 a155,60 0 1,1 -310,0" fill="none" />
              <defs>
                <linearGradient id="ob1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6C3FF5" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.6" />
                </linearGradient>
              </defs>
            </svg>

            <svg style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', animation: 'orbit-spin 14s linear infinite reverse' }} width="440" height="440" viewBox="0 0 440 440" fill="none">
              <ellipse cx="220" cy="220" rx="210" ry="70" stroke="rgba(0,212,255,0.15)" strokeWidth="1" />
              <circle r="5" fill="#00D4FF" opacity="0.8">
                <animateMotion dur="14s" repeatCount="indefinite" direction="reverse">
                  <mpath href="#orb2" />
                </animateMotion>
              </circle>
              <path id="orb2" d="M220,220 m-210,0 a210,70 0 1,1 420,0 a210,70 0 1,1 -420,0" fill="none" />
            </svg>

            {/* Floating Product Cards */}
            <div className="floating-product" style={{ top: '5%', right: '-5%', '--float-dur': '4s' } as React.CSSProperties}>
              <span className="fp-emoji">📱</span>
              <div className="fp-info">
                <span className="fp-name">iPhone 15 Pro</span>
                <span className="fp-price">4,299 ر.س</span>
              </div>
            </div>
            <div className="floating-product" style={{ bottom: '10%', right: '0%', '--float-dur': '5s' } as React.CSSProperties}>
              <span className="fp-emoji">🎧</span>
              <div className="fp-info">
                <span className="fp-name">Sony XM5</span>
                <span className="fp-price">1,299 ر.س</span>
              </div>
            </div>
            <div className="floating-product" style={{ top: '15%', left: '-5%', '--float-dur': '3.5s' } as React.CSSProperties}>
              <span className="fp-emoji">⌚</span>
              <div className="fp-info">
                <span className="fp-name">Apple Watch</span>
                <span className="fp-price">2,899 ر.س</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="trust-bar">
        <div className="trust-bar-inner">
          {[
            { icon: '🚀', strong: 'شحن مجاني', span: 'للطلبات فوق 300 ريال' },
            { icon: '🔒', strong: 'دفع آمن 100%', span: 'تشفير SSL معتمد' },
            { icon: '↩️', strong: 'إرجاع مجاني', span: 'خلال 30 يوم من الاستلام' },
            { icon: '🎧', strong: 'دعم 24/7', span: 'فريق متخصص دائمًا' },
          ].map((item, i) => (
            <div className="trust-bar-item" key={i}>
              <div className="trust-bar-icon">{item.icon}</div>
              <div className="trust-bar-text">
                <strong>{item.strong}</strong>
                <span>{item.span}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FLASH SALE */}
      <section style={{ background: '#080B14', position: 'relative', zIndex: 10, padding: '60px clamp(16px,4vw,80px)' }}>
        <div className="section-inner">
          <RevealSection>
            <div className="section-eyebrow">العروض الحصرية</div>
            <h2 className="section-title"><span className="gradient-text">عرض البرق</span> ⚡</h2>
            <p className="section-subtitle">عروض محدودة الوقت تنتهي قريبًا — لا تفوّتها!</p>
          </RevealSection>

          {/* Countdown */}
          <div className="timer-container">
            <div className="timer-box">
              <span>{countdown.h}</span>
              <small>ساعة</small>
            </div>
            <span className="timer-separator">:</span>
            <div className="timer-box">
              <span>{countdown.m}</span>
              <small>دقيقة</small>
            </div>
            <span className="timer-separator">:</span>
            <div className="timer-box">
              <span>{countdown.s}</span>
              <small>ثانية</small>
            </div>
          </div>

          <div className="products-grid">
            {flashProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                wishlist={wishlist}
                onToggleWishlist={onToggleWishlist}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SEPARATOR */}
      <div className="section-separator" />

      {/* FEATURED PRODUCTS */}
      <section style={{ position: 'relative', zIndex: 10, padding: '60px clamp(16px,4vw,80px)' }}>
        <div className="section-inner">
          <RevealSection>
            <div className="section-eyebrow">المنتجات</div>
            <h2 className="section-title">الأكثر <span className="gradient-text">مبيعًا</span></h2>
            <p className="section-subtitle">منتجات مختارة بعناية تُرضي أعلى معايير الجودة.</p>
          </RevealSection>

          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                wishlist={wishlist}
                onToggleWishlist={onToggleWishlist}
                onNavigate={onNavigate}
              />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <button className="btn btn-secondary btn-lg" onClick={() => onNavigate('shop')}>
              عرض جميع المنتجات ←
            </button>
          </div>
        </div>
      </section>

      {/* CATEGORIES BANNER */}
      <div className="section-separator" />
      <section style={{ position: 'relative', zIndex: 10, padding: '60px clamp(16px,4vw,80px)', background: 'rgba(108,63,245,0.03)' }}>
        <div className="section-inner">
          <RevealSection>
            <div className="section-eyebrow">التصنيفات</div>
            <h2 className="section-title">تسوّق حسب <span className="gradient-text">الفئة</span></h2>
          </RevealSection>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16, marginTop: 40 }}>
            {[
              { emoji: '📱', label: 'الإلكترونيات', count: 42, cat: 'electronics' },
              { emoji: '👗', label: 'الأزياء', count: 128, cat: 'fashion' },
              { emoji: '🏠', label: 'المنزل', count: 87, cat: 'home' },
              { emoji: '🎮', label: 'الألعاب', count: 34, cat: 'gaming' },
              { emoji: '📚', label: 'الكتب', count: 215, cat: 'books' },
              { emoji: '💄', label: 'الجمال', count: 93, cat: 'beauty' },
            ].map((cat, i) => (
              <button
                key={i}
                onClick={() => onNavigate('shop')}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(108,63,245,0.2)',
                  borderRadius: 16,
                  padding: '24px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 12,
                  cursor: 'pointer',
                  transition: 'all 300ms',
                  textAlign: 'center',
                  fontFamily: 'Tajawal, sans-serif',
                  color: '#F0F4FF',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(108,63,245,0.6)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                  (e.currentTarget as HTMLElement).style.background = 'rgba(108,63,245,0.1)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(108,63,245,0.2)';
                  (e.currentTarget as HTMLElement).style.transform = '';
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
                }}
              >
                <span style={{ fontSize: 40 }}>{cat.emoji}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{cat.label}</div>
                  <div style={{ fontSize: 12, color: 'rgba(240,244,255,0.5)' }}>{cat.count} منتج</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BANNER */}
      <div className="section-separator" />
      <section style={{ position: 'relative', zIndex: 10, padding: '60px clamp(16px,4vw,80px)' }}>
        <div className="section-inner">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32 }}>
            {[
              { value: '+2M', label: 'عميل سعيد', emoji: '😊' },
              { value: '+500K', label: 'منتج متاح', emoji: '📦' },
              { value: '99.8%', label: 'رضا العملاء', emoji: '⭐' },
              { value: '24/7', label: 'دعم متواصل', emoji: '🎧' },
            ].map((stat, i) => (
              <RevealSection key={i} delay={i * 100}>
                <div style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(108,63,245,0.2)',
                  borderRadius: 16,
                  padding: '32px 24px',
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: 36, marginBottom: 8 }}>{stat.emoji}</div>
                  <div style={{
                    fontSize: 40,
                    fontWeight: 900,
                    fontFamily: 'DM Sans, sans-serif',
                    background: 'linear-gradient(135deg, #6C3FF5 0%, #00D4FF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>{stat.value}</div>
                  <div style={{ fontSize: 14, color: 'rgba(240,244,255,0.65)', marginTop: 8 }}>{stat.label}</div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="falak-footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
                  <ellipse cx="20" cy="20" rx="18" ry="7" stroke="url(#fg1)" strokeWidth="1.5" fill="none" transform="rotate(-25 20 20)" />
                  <circle cx="20" cy="20" r="10" fill="url(#fr1)" />
                  <text x="20" y="24" fontFamily="Tajawal" fontSize="10" fontWeight="900" fill="white" textAnchor="middle">ف</text>
                  <defs>
                    <linearGradient id="fg1" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6C3FF5" />
                      <stop offset="100%" stopColor="#00D4FF" />
                    </linearGradient>
                    <radialGradient id="fr1" cx="35%" cy="35%" r="65%">
                      <stop offset="0%" stopColor="#9B6FF5" />
                      <stop offset="100%" stopColor="#4A1FB8" />
                    </radialGradient>
                  </defs>
                </svg>
                <span style={{ fontSize: 20, fontWeight: 800 }}>فلك ستور</span>
              </div>
              <p>منصة التسوق الكونية الأولى في المنطقة — نُوصل إليك كل ما تحتاجه بسرعة الضوء وجودة الفضاء.</p>
            </div>
            <div>
              <div className="footer-col-title">التسوق</div>
              <ul className="footer-links">
                <li><a onClick={() => onNavigate('shop')} style={{ cursor: 'pointer' }}>جميع المنتجات</a></li>
                <li><a onClick={() => onNavigate('shop')} style={{ cursor: 'pointer' }}>الإلكترونيات</a></li>
                <li><a onClick={() => onNavigate('shop')} style={{ cursor: 'pointer' }}>الأزياء</a></li>
                <li><a onClick={() => onNavigate('shop')} style={{ cursor: 'pointer' }}>العروض ⚡</a></li>
              </ul>
            </div>
            <div>
              <div className="footer-col-title">الدعم</div>
              <ul className="footer-links">
                <li><a href="#">تواصل معنا</a></li>
                <li><a href="#">الأسئلة الشائعة</a></li>
                <li><a href="#">تتبع طلبك</a></li>
                <li><a href="#">الإرجاع</a></li>
              </ul>
            </div>
            <div>
              <div className="footer-col-title">حسابي</div>
              <ul className="footer-links">
                <li><a onClick={() => onNavigate('account')} style={{ cursor: 'pointer' }}>ملفي الشخصي</a></li>
                <li><a onClick={() => onNavigate('account')} style={{ cursor: 'pointer' }}>طلباتي</a></li>
                <li><a onClick={() => onNavigate('wishlist')} style={{ cursor: 'pointer' }}>المفضلة</a></li>
                <li><a onClick={() => onNavigate('account')} style={{ cursor: 'pointer' }}>تسجيل الدخول</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-divider" />
          <div className="footer-bottom">
            <p>© 2025 فلك ستور — جميع الحقوق محفوظة</p>
            <div className="social-links">
              <a className="social-link" href="#" title="تويتر">𝕏</a>
              <a className="social-link" href="#" title="إنستغرام">📸</a>
              <a className="social-link" href="#" title="سناب">👻</a>
              <a className="social-link" href="#" title="تيك توك">🎵</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
