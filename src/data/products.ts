export interface Product {
  id: number;
  name: string;
  desc: string;
  price: number;
  oldPrice?: number;
  emoji: string;
  badge?: string;
  badgeType?: 'violet' | 'coral' | 'gold';
  rating: number;
  reviews: number;
  isFlashSale?: boolean;
  isFeatured?: boolean;
  category: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    desc: 'تيتانيوم فضائي، شاشة Dynamic Island، كاميرا 48MP',
    price: 4299,
    oldPrice: 5499,
    emoji: '📱',
    badge: '⚡ عرض',
    badgeType: 'coral',
    rating: 5,
    reviews: 842,
    isFlashSale: true,
    isFeatured: true,
    category: 'electronics'
  },
  {
    id: 2,
    name: 'Sony WH-1000XM5',
    desc: 'سماعات لاسلكية بخاصية إلغاء الضوضاء الرائدة',
    price: 1299,
    oldPrice: 1799,
    emoji: '🎧',
    badge: '⚡ عرض',
    badgeType: 'coral',
    rating: 5,
    reviews: 523,
    isFlashSale: true,
    isFeatured: true,
    category: 'electronics'
  },
  {
    id: 3,
    name: 'Apple Watch Ultra 2',
    desc: 'ساعة ذكية للمغامرات الشديدة، درع التيتانيوم',
    price: 2899,
    oldPrice: 3499,
    emoji: '⌚',
    badge: '✦ مميز',
    badgeType: 'gold',
    rating: 5,
    reviews: 318,
    isFlashSale: false,
    isFeatured: true,
    category: 'electronics'
  },
  {
    id: 4,
    name: 'MacBook Pro M3 Pro',
    desc: 'معالج M3 Pro، شاشة Liquid Retina XDR، 18 ساعة بطارية',
    price: 8999,
    oldPrice: 10499,
    emoji: '💻',
    badge: '✦ مميز',
    badgeType: 'gold',
    rating: 5,
    reviews: 267,
    isFlashSale: true,
    isFeatured: true,
    category: 'electronics'
  },
  {
    id: 5,
    name: 'AirPods Pro 2',
    desc: 'صوت غامر، إلغاء ضوضاء نشط، شحن MagSafe',
    price: 799,
    oldPrice: 999,
    emoji: '🎵',
    rating: 4,
    reviews: 1024,
    isFlashSale: false,
    isFeatured: false,
    category: 'electronics'
  },
  {
    id: 6,
    name: 'iPad Pro M4',
    desc: 'شاشة OLED Ultra Retina XDR، أرفع iPad في التاريخ',
    price: 4599,
    oldPrice: 5299,
    emoji: '📟',
    badge: '⚡ عرض',
    badgeType: 'coral',
    rating: 5,
    reviews: 412,
    isFlashSale: true,
    isFeatured: true,
    category: 'electronics'
  },
  {
    id: 7,
    name: 'PS5 Pro',
    desc: 'معالج رسومات محسّن، Ray Tracing متقدم، 2TB SSD',
    price: 2599,
    oldPrice: 3199,
    emoji: '🎮',
    badge: '✦ مميز',
    badgeType: 'gold',
    rating: 5,
    reviews: 689,
    isFlashSale: false,
    isFeatured: true,
    category: 'gaming'
  },
  {
    id: 8,
    name: 'DJI Mavic 3 Pro',
    desc: 'طائرة بدون طيار بثلاث كاميرات Hasselblad',
    price: 5499,
    oldPrice: 6799,
    emoji: '🚁',
    rating: 5,
    reviews: 198,
    isFlashSale: false,
    isFeatured: true,
    category: 'electronics'
  },
  {
    id: 9,
    name: 'Samsung Galaxy S24 Ultra',
    desc: 'كاميرا 200MP، قلم S Pen مدمج، شاشة Dynamic AMOLED',
    price: 3899,
    oldPrice: 4699,
    emoji: '📲',
    badge: '⚡ عرض',
    badgeType: 'coral',
    rating: 4,
    reviews: 756,
    isFlashSale: true,
    isFeatured: false,
    category: 'electronics'
  },
  {
    id: 10,
    name: 'Nike Air Max Dn8',
    desc: 'حذاء رياضي بتقنية Air وسادة مزدوجة، راحة لا تُصدق',
    price: 549,
    oldPrice: 749,
    emoji: '👟',
    rating: 4,
    reviews: 2341,
    isFlashSale: false,
    isFeatured: false,
    category: 'fashion'
  },
  {
    id: 11,
    name: 'Dyson V15 Detect',
    desc: 'مكنسة كهربائية بشعاع ليزر للكشف عن الغبار',
    price: 1899,
    oldPrice: 2299,
    emoji: '🌀',
    badge: '✦ مميز',
    badgeType: 'gold',
    rating: 5,
    reviews: 445,
    isFlashSale: false,
    isFeatured: true,
    category: 'home'
  },
  {
    id: 12,
    name: 'Nespresso Vertuo Pop',
    desc: 'ماكينة قهوة كبسول أنيقة، 5 أحجام، تبخير في 30 ثانية',
    price: 449,
    oldPrice: 599,
    emoji: '☕',
    badge: '⚡ عرض',
    badgeType: 'coral',
    rating: 4,
    reviews: 892,
    isFlashSale: true,
    isFeatured: false,
    category: 'home'
  }
];

export const categories = [
  { id: 'all', label: 'الكل', emoji: '✨' },
  { id: 'electronics', label: 'الإلكترونيات', emoji: '📱' },
  { id: 'fashion', label: 'الأزياء', emoji: '👗' },
  { id: 'home', label: 'المنزل', emoji: '🏠' },
  { id: 'gaming', label: 'الألعاب', emoji: '🎮' },
];
