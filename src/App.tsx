import { useState, useCallback } from 'react';
import Loader from './components/Loader';
import CosmicBg from './components/CosmicBg';
import Navbar from './components/Navbar';
import CartDrawer, { CartItem } from './components/CartDrawer';
import SearchModal from './components/SearchModal';
import Toast, { ToastMessage } from './components/Toast';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AccountPage from './pages/AccountPage';
import { Product } from './data/products';

type Page = 'home' | 'shop' | 'product' | 'account' | 'wishlist';

let toastId = 0;

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [productId, setProductId] = useState<number>(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'info') => {
    const id = ++toastId;
    setToasts(prev => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const handleNavigate = useCallback((p: string, id?: number) => {
    if (p === 'product' && id) {
      setProductId(id);
      setPage('product');
    } else if (p === 'wishlist') {
      setPage('account');
    } else {
      setPage((p as Page) || 'home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAddToCart = useCallback((product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) {
        return prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`تمت الإضافة: ${product.name} ✓`, 'success');
  }, [showToast]);

  const handleUpdateQty = useCallback((id: number, qty: number) => {
    setCartItems(prev => prev.map(i => i.product.id === id ? { ...i, quantity: qty } : i));
  }, []);

  const handleRemoveFromCart = useCallback((id: number) => {
    setCartItems(prev => prev.filter(i => i.product.id !== id));
    showToast('تمت الإزالة من السلة', 'info');
  }, [showToast]);

  const handleToggleWishlist = useCallback((id: number) => {
    setWishlist(prev => {
      const isIn = prev.includes(id);
      showToast(isIn ? 'تمت الإزالة من المفضلة' : 'تمت الإضافة للمفضلة ♥', isIn ? 'info' : 'success');
      return isIn ? prev.filter(i => i !== id) : [...prev, id];
    });
  }, [showToast]);

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <>
      <Loader />
      <CosmicBg />
      <Navbar
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        onSearchOpen={() => setSearchOpen(true)}
        onNavigate={handleNavigate}
        currentPage={page}
      />

      {page === 'home' && (
        <HomePage
          onAddToCart={handleAddToCart}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onNavigate={handleNavigate}
        />
      )}

      {page === 'shop' && (
        <ShopPage
          onAddToCart={handleAddToCart}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onNavigate={handleNavigate}
        />
      )}

      {page === 'product' && (
        <ProductDetailPage
          productId={productId}
          onAddToCart={handleAddToCart}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onNavigate={handleNavigate}
        />
      )}

      {page === 'account' && (
        <AccountPage
          wishlist={wishlist}
          onNavigate={handleNavigate}
        />
      )}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      <Toast toasts={toasts} onRemove={removeToast} />
    </>
  );
}
