import { useState } from 'react';
import { Product, products } from '../data/products';
import ProductCard from '../components/ProductCard';

interface ProductDetailProps {
  productId: number;
  onAddToCart: (product: Product) => void;
  wishlist: number[];
  onToggleWishlist: (id: number) => void;
  onNavigate: (page: string, id?: number) => void;
}

const mockReviews = [
  { id: 1, user: 'أحمد محمد', rating: 5, comment: 'منتج رائع جدًا، التوصيل سريع وكل شيء ممتاز!', date: 'منذ 3 أيام' },
  { id: 2, user: 'سارة العمري', rating: 4, comment: 'جودة عالية وسعر مناسب، أنصح به بشدة', date: 'منذ أسبوع' },
  { id: 3, user: 'خالد النجار', rating: 5, comment: 'تجربة تسوق ممتازة من فلك ستور!', date: 'منذ أسبوعين' },
];

export default function ProductDetailPage({ productId, onAddToCart, wishlist, onToggleWishlist, onNavigate }: ProductDetailProps) {
  const product = products.find(p => p.id === productId) || products[0];
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const isWishlisted = wishlist.includes(product.id);

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const renderStars = (rating: number, size = 16) => (
    <span style={{ color: '#FFB800', fontSize: size }}>
      {Array.from({ length: 5 }, (_, i) => i < rating ? '★' : '☆').join('')}
    </span>
  );

  return (
    <section style={{ position: 'relative', zIndex: 10, padding: '100px clamp(16px,4vw,80px) 80px' }}>
      <div className="section-inner">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 32, fontSize: 13, color: 'rgba(240,244,255,0.5)' }}>
          <span onClick={() => onNavigate('home')} style={{ cursor: 'pointer', color: '#6C3FF5' }}>الرئيسية</span>
          <span>/</span>
          <span onClick={() => onNavigate('shop')} style={{ cursor: 'pointer', color: '#6C3FF5' }}>المتجر</span>
          <span>/</span>
          <span>{product.name}</span>
        </div>

        {/* Product Layout */}
        <div className="product-detail-layout">
          {/* Image */}
          <div>
            <div className="product-detail-image">
              {product.badge && (
                <span className={`product-badge ${product.badgeType === 'coral' ? 'sale' : product.badgeType === 'gold' ? 'gold' : ''}`} style={{ position: 'absolute', top: 20, right: 20 }}>
                  {product.badge}
                </span>
              )}
              <span>{product.emoji}</span>
            </div>
            {/* Thumbnails mock */}
            <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
              {[...Array(4)].map((_, i) => (
                <div key={i} style={{
                  width: 72, height: 72,
                  borderRadius: 10,
                  background: 'rgba(108,63,245,0.1)',
                  border: i === 0 ? '2px solid #6C3FF5' : '1px solid rgba(108,63,245,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 28, cursor: 'pointer',
                }}>
                  {product.emoji}
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              {renderStars(product.rating)}
              <span style={{ fontSize: 13, color: 'rgba(240,244,255,0.5)' }}>({product.reviews.toLocaleString('ar')} مراجعة)</span>
              {product.isFlashSale && <span className="badge badge-coral">⚡ عرض البرق</span>}
            </div>

            <h1 style={{ fontSize: 'clamp(24px,3vw,40px)', fontWeight: 900, marginBottom: 12, lineHeight: 1.2 }}>
              {product.name}
            </h1>
            <p style={{ fontSize: 15, color: 'rgba(240,244,255,0.65)', lineHeight: 1.7, marginBottom: 24 }}>
              {product.desc}
            </p>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 32 }}>
              <span className="price-main" style={{ fontSize: 40 }}>{product.price.toLocaleString()} ر.س</span>
              {product.oldPrice && (
                <>
                  <span className="price-old" style={{ fontSize: 18 }}>{product.oldPrice.toLocaleString()} ر.س</span>
                  <span className="badge badge-coral">
                    وفّر {Math.round((1 - product.price / product.oldPrice) * 100)}%
                  </span>
                </>
              )}
            </div>

            {/* Quantity */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <span style={{ fontSize: 14, color: 'rgba(240,244,255,0.65)' }}>الكمية:</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(108,63,245,0.2)', borderRadius: 10, padding: '4px 8px' }}>
                <button className="qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                <span className="qty-value" style={{ fontSize: 18, minWidth: 32, textAlign: 'center' }}>{quantity}</span>
                <button className="qty-btn" onClick={() => setQuantity(q => q + 1)}>+</button>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 32 }}>
              <button
                className="btn btn-primary btn-lg"
                style={{ flex: 1 }}
                onClick={() => { for (let i = 0; i < quantity; i++) onAddToCart(product); }}
              >
                🛒 أضف للسلة
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => onToggleWishlist(product.id)}
                style={isWishlisted ? { background: 'rgba(255,77,109,0.15)', borderColor: '#FF4D6D', color: '#FF4D6D' } : {}}
              >
                {isWishlisted ? '♥ في المفضلة' : '♡ المفضلة'}
              </button>
            </div>

            {/* Trust items */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                { icon: '🚀', text: 'شحن مجاني للطلبات فوق 300 ر.س' },
                { icon: '🔒', text: 'دفع آمن ومشفر 100%' },
                { icon: '↩️', text: 'إرجاع مجاني خلال 30 يوم' },
                { icon: '✅', text: 'ضمان أصالة المنتج' },
              ].map((item, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(108,63,245,0.1)',
                  borderRadius: 10, padding: '10px 14px',
                  fontSize: 12, color: 'rgba(240,244,255,0.65)',
                }}>
                  <span>{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ marginTop: 60 }}>
          <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid rgba(108,63,245,0.15)', marginBottom: 32 }}>
            {(['desc', 'specs', 'reviews'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '12px 24px',
                  background: 'none',
                  border: 'none',
                  borderBottom: activeTab === tab ? '2px solid #6C3FF5' : '2px solid transparent',
                  color: activeTab === tab ? '#F0F4FF' : 'rgba(240,244,255,0.5)',
                  fontFamily: 'Tajawal, sans-serif',
                  fontSize: 15,
                  fontWeight: activeTab === tab ? 700 : 400,
                  cursor: 'pointer',
                  transition: 'all 200ms',
                  marginBottom: -1,
                }}
              >
                {tab === 'desc' ? 'الوصف' : tab === 'specs' ? 'المواصفات' : `المراجعات (${mockReviews.length})`}
              </button>
            ))}
          </div>

          {activeTab === 'desc' && (
            <div style={{ color: 'rgba(240,244,255,0.7)', lineHeight: 1.8, fontSize: 15, maxWidth: 700 }}>
              <p style={{ marginBottom: 16 }}>{product.desc}</p>
              <p>منتج أصلي 100% مع ضمان الشركة المصنّعة. يأتي في عبوة رسمية مع جميع الملحقات الأصلية.</p>
            </div>
          )}

          {activeTab === 'specs' && (
            <div style={{ maxWidth: 600 }}>
              {[
                { key: 'الماركة', value: product.name.split(' ')[0] },
                { key: 'الفئة', value: product.category === 'electronics' ? 'إلكترونيات' : product.category },
                { key: 'الضمان', value: '12 شهرًا' },
                { key: 'الحالة', value: 'جديد 100%' },
                { key: 'بلد الصنع', value: 'مستورد' },
              ].map((spec, i) => (
                <div key={i} style={{
                  display: 'flex',
                  borderBottom: '1px solid rgba(108,63,245,0.1)',
                  padding: '14px 0',
                }}>
                  <span style={{ width: '40%', color: 'rgba(240,244,255,0.5)', fontSize: 14 }}>{spec.key}</span>
                  <span style={{ fontSize: 14, color: '#F0F4FF', fontWeight: 500 }}>{spec.value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              {/* Rating summary */}
              <div style={{ display: 'flex', gap: 32, alignItems: 'center', marginBottom: 32 }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 64, fontWeight: 900, fontFamily: 'DM Sans, sans-serif', lineHeight: 1 }}>
                    {product.rating}.0
                  </div>
                  <div style={{ marginTop: 4 }}>{renderStars(product.rating, 20)}</div>
                  <div style={{ fontSize: 12, color: 'rgba(240,244,255,0.5)', marginTop: 4 }}>
                    {product.reviews.toLocaleString('ar')} مراجعة
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  {[5, 4, 3, 2, 1].map(star => (
                    <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <span style={{ fontSize: 12, color: '#FFB800', minWidth: 20 }}>{star}★</span>
                      <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 9999, overflow: 'hidden' }}>
                        <div style={{
                          height: '100%',
                          width: star === 5 ? '75%' : star === 4 ? '15%' : star === 3 ? '5%' : '3%',
                          background: 'linear-gradient(90deg, #6C3FF5, #00D4FF)',
                          borderRadius: 9999,
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Review cards */}
              {mockReviews.map(review => (
                <div key={review.id} className="review-card">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(108,63,245,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                        👤
                      </div>
                      <span style={{ fontWeight: 700, fontSize: 14 }}>{review.user}</span>
                    </div>
                    <span style={{ fontSize: 12, color: 'rgba(240,244,255,0.35)' }}>{review.date}</span>
                  </div>
                  {renderStars(review.rating, 14)}
                  <p style={{ fontSize: 14, color: 'rgba(240,244,255,0.65)', marginTop: 8, lineHeight: 1.6 }}>
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div style={{ marginTop: 80 }}>
            <div className="section-separator" style={{ marginBottom: 60 }} />
            <div className="section-eyebrow">منتجات مشابهة</div>
            <h2 className="section-title" style={{ marginBottom: 0 }}>قد يعجبك <span className="gradient-text">أيضًا</span></h2>
            <div className="products-grid">
              {relatedProducts.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={onAddToCart}
                  wishlist={wishlist}
                  onToggleWishlist={onToggleWishlist}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
