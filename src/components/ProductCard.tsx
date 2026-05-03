import { useState } from 'react';
import { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  wishlist: number[];
  onToggleWishlist: (id: number) => void;
  onNavigate: (page: string, id?: number) => void;
}

export default function ProductCard({ product, onAddToCart, wishlist, onToggleWishlist, onNavigate }: ProductCardProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, active: false });
  const isWishlisted = wishlist.includes(product.id);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = (y - rect.height / 2) / 20;
    const rotateY = (rect.width / 2 - x) / 20;
    setTilt({ x: rotateX, y: rotateY, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, active: false });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => i < rating ? '★' : '☆').join('');
  };

  return (
    <div
      className="product-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onNavigate('product', product.id)}
      style={{
        transform: tilt.active
          ? `translateY(-6px) perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
          : undefined,
      }}
    >
      <div className="product-image">
        {product.badge && (
          <span className={`product-badge ${product.badgeType === 'coral' ? 'sale' : product.badgeType === 'gold' ? 'gold' : ''}`}>
            {product.badge}
          </span>
        )}
        <button
          className={`product-wishlist ${isWishlisted ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
        >
          {isWishlisted ? '♥' : '♡'}
        </button>
        <span style={{ zIndex: 1 }}>{product.emoji}</span>
      </div>
      <div className="product-info">
        <div className="product-stars">
          <span className="stars-icons">{renderStars(product.rating)}</span>
          <span className="stars-count">({product.reviews.toLocaleString('ar')})</span>
        </div>
        <div className="product-name">{product.name}</div>
        <div className="product-desc">{product.desc}</div>
        <div className="product-footer">
          <div className="product-price">
            <span className="price-main">{product.price.toLocaleString()} ر.س</span>
            {product.oldPrice && (
              <span className="price-old">{product.oldPrice.toLocaleString()} ر.س</span>
            )}
          </div>
          <button
            className="btn btn-primary btn-sm"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
          >
            أضف للسلة
          </button>
        </div>
      </div>
    </div>
  );
}
