import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: number, qty: number) => void;
  onRemove: (id: number) => void;
}

export default function CartDrawer({ open, onClose, items, onUpdateQty, onRemove }: CartDrawerProps) {
  if (!open) return null;

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <div className="cart-drawer">
        <div className="cart-drawer-header">
          <span className="cart-drawer-title">🛒 سلة التسوق</span>
          <button className="cart-close-btn" onClick={onClose}>✕</button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <span style={{ fontSize: 60 }}>🛒</span>
            <p style={{ fontSize: 16, fontWeight: 600 }}>سلتك فارغة</p>
            <p style={{ fontSize: 13 }}>أضف منتجات من المتجر</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(item => (
                <div key={item.product.id} className="cart-item">
                  <div className="cart-item-emoji">{item.product.emoji}</div>
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.product.name}</div>
                    <div className="cart-item-price">{(item.product.price * item.quantity).toLocaleString()} ر.س</div>
                    <div className="cart-item-qty">
                      <button className="qty-btn" onClick={() => {
                        if (item.quantity <= 1) onRemove(item.product.id);
                        else onUpdateQty(item.product.id, item.quantity - 1);
                      }}>−</button>
                      <span className="qty-value">{item.quantity}</span>
                      <button className="qty-btn" onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}>+</button>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemove(item.product.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'rgba(240,244,255,0.35)',
                      cursor: 'pointer',
                      fontSize: 16,
                      alignSelf: 'flex-start',
                    }}
                  >✕</button>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              {total >= 300 && (
                <div style={{
                  background: 'rgba(0,212,255,0.1)',
                  border: '1px solid rgba(0,212,255,0.2)',
                  borderRadius: 8,
                  padding: '8px 12px',
                  fontSize: 12,
                  color: '#00D4FF',
                  marginBottom: 12,
                  textAlign: 'center'
                }}>
                  🚀 مبروك! شحن مجاني لطلبك
                </div>
              )}
              {total < 300 && (
                <div style={{
                  background: 'rgba(255,184,0,0.08)',
                  border: '1px solid rgba(255,184,0,0.2)',
                  borderRadius: 8,
                  padding: '8px 12px',
                  fontSize: 12,
                  color: '#FFB800',
                  marginBottom: 12,
                  textAlign: 'center'
                }}>
                  أضف {(300 - total).toLocaleString()} ر.س للحصول على شحن مجاني
                </div>
              )}
              <div className="cart-total-row">
                <span className="cart-total-label">الإجمالي</span>
                <span className="cart-total-value">{total.toLocaleString()} ر.س</span>
              </div>
              <button className="btn btn-primary" style={{ width: '100%', marginBottom: 12 }}>
                إتمام الشراء 🚀
              </button>
              <button className="btn btn-secondary" style={{ width: '100%' }} onClick={onClose}>
                متابعة التسوق
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
