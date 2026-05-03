import { useState, useMemo } from 'react';
import { products, categories, Product } from '../data/products';
import ProductCard from '../components/ProductCard';

interface ShopPageProps {
  onAddToCart: (product: Product) => void;
  wishlist: number[];
  onToggleWishlist: (id: number) => void;
  onNavigate: (page: string, id?: number) => void;
}

export default function ShopPage({ onAddToCart, wishlist, onToggleWishlist, onNavigate }: ShopPageProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFlash, setOnlyFlash] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeCategory !== 'all') list = list.filter(p => p.category === activeCategory);
    if (onlyFlash) list = list.filter(p => p.isFlashSale);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'reviews') list.sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [activeCategory, sortBy, searchQuery, onlyFlash]);

  return (
    <>
      {/* Shop Hero */}
      <div className="shop-hero">
        <div className="shop-hero-inner">
          <div className="section-eyebrow">المتجر</div>
          <h1 className="section-title">
            جميع <span className="gradient-text">المنتجات</span>
          </h1>
          <p style={{ color: 'rgba(240,244,255,0.65)', fontSize: 16, maxWidth: 500, marginBottom: 32 }}>
            {filtered.length} منتج متاح — ابحث، تصفّح، واشترِ بكل يُسر
          </p>

          {/* Search in shop */}
          <div style={{ position: 'relative', maxWidth: 480, display: 'flex', alignItems: 'center' }}>
            <span style={{ position: 'absolute', right: 16, color: 'rgba(240,244,255,0.35)', fontSize: 16 }}>🔍</span>
            <input
              className="falak-input"
              placeholder="ابحث في المتجر..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ paddingRight: 48 }}
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="shop-filters">
        <div className="shop-filters-inner">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`filter-chip ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
          <button
            className={`filter-chip ${onlyFlash ? 'active' : ''}`}
            onClick={() => setOnlyFlash(!onlyFlash)}
            style={onlyFlash ? { background: 'rgba(255,77,109,0.2)', borderColor: '#FF4D6D', color: '#FF4D6D' } : {}}
          >
            ⚡ العروض فقط
          </button>

          {/* Sort */}
          <div style={{ marginRight: 'auto' }}>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{
                padding: '8px 16px',
                borderRadius: 9999,
                border: '1px solid rgba(108,63,245,0.2)',
                background: 'rgba(255,255,255,0.03)',
                color: 'rgba(240,244,255,0.65)',
                fontSize: 13,
                fontFamily: 'Tajawal, sans-serif',
                cursor: 'pointer',
                outline: 'none',
                direction: 'rtl',
              }}
            >
              <option value="default">الترتيب الافتراضي</option>
              <option value="price-asc">السعر: الأقل أولًا</option>
              <option value="price-desc">السعر: الأعلى أولًا</option>
              <option value="rating">الأعلى تقييمًا</option>
              <option value="reviews">الأكثر مراجعات</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <section style={{ position: 'relative', zIndex: 10, padding: '0 clamp(16px,4vw,80px) 80px' }}>
        <div className="section-inner">
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'rgba(240,244,255,0.35)' }}>
              <div style={{ fontSize: 60, marginBottom: 16 }}>🔍</div>
              <p style={{ fontSize: 18, fontWeight: 600 }}>لا توجد نتائج</p>
              <p style={{ fontSize: 14, marginTop: 8 }}>جرّب تصنيفًا مختلفًا أو بحثًا آخر</p>
            </div>
          ) : (
            <div className="products-grid">
              {filtered.map(product => (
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
          )}
        </div>
      </section>
    </>
  );
}
