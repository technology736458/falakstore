import { useState } from 'react';
import { products } from '../data/products';

interface AccountPageProps {
  wishlist: number[];
  onNavigate: (page: string, id?: number) => void;
}

const mockOrders = [
  { id: '#FK-28491', date: '12 يناير 2025', total: 4299, items: 1, status: 'delivered' as const, statusLabel: 'تم التوصيل' },
  { id: '#FK-28205', date: '8 يناير 2025', total: 1299, items: 1, status: 'shipping' as const, statusLabel: 'في الطريق' },
  { id: '#FK-27918', date: '1 يناير 2025', total: 2599, items: 2, status: 'pending' as const, statusLabel: 'قيد المعالجة' },
];

type Tab = 'profile' | 'orders' | 'wishlist' | 'settings';

export default function AccountPage({ wishlist, onNavigate }: AccountPageProps) {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [name, setName] = useState('أحمد محمد');
  const [email, setEmail] = useState('ahmed@falakstore.com');
  const [phone, setPhone] = useState('+966 50 123 4567');

  const navItems: { id: Tab; label: string; emoji: string }[] = [
    { id: 'profile', label: 'ملفي الشخصي', emoji: '👤' },
    { id: 'orders', label: 'طلباتي', emoji: '📦' },
    { id: 'wishlist', label: 'المفضلة', emoji: '♥' },
    { id: 'settings', label: 'الإعدادات', emoji: '⚙️' },
  ];

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <section style={{ position: 'relative', zIndex: 10, padding: '100px clamp(16px,4vw,80px) 80px' }}>
      <div className="section-inner">
        <div className="section-eyebrow">حسابي</div>
        <h1 className="section-title" style={{ marginBottom: 40 }}>
          مرحبًا، <span className="gradient-text">{name.split(' ')[0]}</span> 👋
        </h1>

        <div className="account-grid">
          {/* Sidebar */}
          <div className="account-sidebar">
            {/* Avatar */}
            <div style={{ textAlign: 'center', marginBottom: 24, paddingBottom: 24, borderBottom: '1px solid rgba(108,63,245,0.15)' }}>
              <div style={{
                width: 80, height: 80, borderRadius: '50%',
                background: 'linear-gradient(135deg, #6C3FF5, #00D4FF)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 36, margin: '0 auto 12px',
              }}>👤</div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{name}</div>
              <div style={{ fontSize: 12, color: 'rgba(240,244,255,0.5)', marginTop: 4 }}>عضو منذ 2023</div>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 8 }}>
                <span className="badge badge-violet">عميل مميز ✦</span>
              </div>
            </div>

            {/* Nav */}
            {navItems.map(item => (
              <div
                key={item.id}
                className={`account-nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <span>{item.emoji}</span>
                <span>{item.label}</span>
                {item.id === 'orders' && (
                  <span style={{
                    marginRight: 'auto', background: '#6C3FF5', color: 'white',
                    borderRadius: '50%', width: 20, height: 20, display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700
                  }}>
                    {mockOrders.length}
                  </span>
                )}
                {item.id === 'wishlist' && wishlist.length > 0 && (
                  <span style={{
                    marginRight: 'auto', background: '#FF4D6D', color: 'white',
                    borderRadius: '50%', width: 20, height: 20, display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700
                  }}>
                    {wishlist.length}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="account-content">
            {activeTab === 'profile' && (
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>معلوماتي الشخصية</h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, color: 'rgba(240,244,255,0.5)', marginBottom: 8 }}>الاسم الكامل</label>
                    <input className="falak-input" value={name} onChange={e => setName(e.target.value)} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, color: 'rgba(240,244,255,0.5)', marginBottom: 8 }}>البريد الإلكتروني</label>
                    <input className="falak-input" value={email} onChange={e => setEmail(e.target.value)} type="email" />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, color: 'rgba(240,244,255,0.5)', marginBottom: 8 }}>رقم الهاتف</label>
                    <input className="falak-input" value={phone} onChange={e => setPhone(e.target.value)} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, color: 'rgba(240,244,255,0.5)', marginBottom: 8 }}>الدولة</label>
                    <input className="falak-input" defaultValue="المملكة العربية السعودية" readOnly />
                  </div>
                </div>
                <button className="btn btn-primary">حفظ التغييرات ✓</button>

                {/* Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginTop: 40 }}>
                  {[
                    { value: mockOrders.length, label: 'طلباتي' },
                    { value: wishlist.length, label: 'في المفضلة' },
                    { value: '2,847', label: 'نقاط الولاء' },
                  ].map((stat, i) => (
                    <div key={i} style={{
                      background: 'rgba(108,63,245,0.05)',
                      border: '1px solid rgba(108,63,245,0.15)',
                      borderRadius: 12, padding: '20px 16px', textAlign: 'center'
                    }}>
                      <div style={{ fontSize: 28, fontWeight: 900, fontFamily: 'DM Sans, sans-serif', color: '#6C3FF5' }}>{stat.value}</div>
                      <div style={{ fontSize: 13, color: 'rgba(240,244,255,0.5)', marginTop: 4 }}>{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>طلباتي</h2>
                {mockOrders.map(order => (
                  <div key={order.id} className="order-card">
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
                        <span style={{ fontWeight: 800, fontFamily: 'DM Sans, sans-serif' }}>{order.id}</span>
                        <span className={`order-status ${order.status}`}>{order.statusLabel}</span>
                      </div>
                      <div style={{ fontSize: 13, color: 'rgba(240,244,255,0.5)' }}>
                        {order.date} • {order.items} {order.items === 1 ? 'منتج' : 'منتجات'}
                      </div>
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ fontSize: 20, fontWeight: 800, fontFamily: 'DM Sans, sans-serif' }}>
                        {order.total.toLocaleString()} ر.س
                      </div>
                      <button style={{
                        marginTop: 8, background: 'none', border: '1px solid rgba(108,63,245,0.3)',
                        borderRadius: 8, padding: '6px 14px', color: '#6C3FF5', fontSize: 13,
                        cursor: 'pointer', fontFamily: 'Tajawal, sans-serif'
                      }}>
                        تفاصيل
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>
                  المفضلة <span style={{ color: '#FF4D6D' }}>♥</span>
                  {wishlist.length === 0 && (
                    <span style={{ fontSize: 14, fontWeight: 400, color: 'rgba(240,244,255,0.5)', marginRight: 8 }}>فارغة</span>
                  )}
                </h2>
                {wishlist.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '60px 0', color: 'rgba(240,244,255,0.35)' }}>
                    <div style={{ fontSize: 60, marginBottom: 16 }}>♡</div>
                    <p style={{ fontSize: 16 }}>لا توجد منتجات في المفضلة</p>
                    <button className="btn btn-primary" style={{ marginTop: 24 }} onClick={() => onNavigate('shop')}>
                      تسوّق الآن
                    </button>
                  </div>
                ) : (
                  <div className="wishlist-grid">
                    {wishlistProducts.map(p => (
                      <div
                        key={p.id}
                        style={{
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid rgba(108,63,245,0.2)',
                          borderRadius: 12, padding: 16, cursor: 'pointer',
                          transition: 'all 200ms',
                        }}
                        onClick={() => onNavigate('product', p.id)}
                        onMouseEnter={e => {
                          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(108,63,245,0.5)';
                          (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                        }}
                        onMouseLeave={e => {
                          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(108,63,245,0.2)';
                          (e.currentTarget as HTMLElement).style.transform = '';
                        }}
                      >
                        <div style={{ fontSize: 48, textAlign: 'center', marginBottom: 8 }}>{p.emoji}</div>
                        <div style={{ fontSize: 13, fontWeight: 700, textAlign: 'center', marginBottom: 4 }}>{p.name}</div>
                        <div style={{ fontSize: 14, fontWeight: 800, color: '#00D4FF', textAlign: 'center', fontFamily: 'DM Sans, sans-serif' }}>
                          {p.price.toLocaleString()} ر.س
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>الإعدادات</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {[
                    { label: 'الإشعارات بالبريد الإلكتروني', checked: true },
                    { label: 'إشعارات العروض والخصومات', checked: true },
                    { label: 'تحديثات حالة الطلبات', checked: true },
                    { label: 'التوصيات الشخصية', checked: false },
                  ].map((setting, i) => (
                    <div key={i} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(108,63,245,0.1)',
                      borderRadius: 10, padding: '16px 20px',
                    }}>
                      <span style={{ fontSize: 14 }}>{setting.label}</span>
                      <div style={{
                        width: 44, height: 24, borderRadius: 12,
                        background: setting.checked ? 'linear-gradient(135deg, #6C3FF5, #00D4FF)' : 'rgba(255,255,255,0.1)',
                        position: 'relative', cursor: 'pointer',
                        transition: 'background 200ms',
                      }}>
                        <div style={{
                          width: 20, height: 20, borderRadius: '50%', background: 'white',
                          position: 'absolute', top: 2, left: setting.checked ? 22 : 2,
                          transition: 'left 200ms',
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 32 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, color: '#FF4D6D' }}>منطقة الخطر</h3>
                  <button style={{
                    background: 'rgba(255,77,109,0.1)', border: '1px solid rgba(255,77,109,0.3)',
                    color: '#FF4D6D', borderRadius: 10, padding: '10px 20px',
                    fontSize: 14, cursor: 'pointer', fontFamily: 'Tajawal, sans-serif',
                  }}>
                    حذف الحساب
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
