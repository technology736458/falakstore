import { useState, useEffect } from 'react';
import { products, Product } from '../data/products';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: string, id?: number) => void;
}

export default function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (!open) { setQuery(''); setResults([]); return; }
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const q = query.toLowerCase();
    setResults(products.filter(p =>
      p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
    ).slice(0, 6));
  }, [query]);

  if (!open) return null;

  return (
    <div className="search-modal" onClick={onClose}>
      <div className="search-box" onClick={e => e.stopPropagation()}>
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            placeholder="ابحث عن منتج..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              style={{ background: 'none', border: 'none', color: 'rgba(240,244,255,0.35)', cursor: 'pointer', fontSize: 16 }}
            >✕</button>
          )}
        </div>

        <div className="search-results">
          {query.trim() === '' && (
            <div style={{ padding: '20px 16px', color: 'rgba(240,244,255,0.35)', fontSize: 13, textAlign: 'center' }}>
              ابحث عن أي منتج...
            </div>
          )}
          {query.trim() !== '' && results.length === 0 && (
            <div style={{ padding: '20px 16px', color: 'rgba(240,244,255,0.35)', fontSize: 13, textAlign: 'center' }}>
              لا توجد نتائج لـ "{query}"
            </div>
          )}
          {results.map(product => (
            <div
              key={product.id}
              className="search-result-item"
              onClick={() => { onNavigate('product', product.id); onClose(); }}
            >
              <span style={{ fontSize: 28 }}>{product.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#F0F4FF' }}>{product.name}</div>
                <div style={{ fontSize: 12, color: 'rgba(240,244,255,0.5)' }}>{product.desc}</div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#00D4FF', fontFamily: 'DM Sans, sans-serif' }}>
                {product.price.toLocaleString()} ر.س
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
