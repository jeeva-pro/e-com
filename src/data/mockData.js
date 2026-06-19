import {
  BadgePercent,
  Boxes,
  CreditCard,
  Headphones,
  Home,
  Laptop,
  PackageCheck,
  Shirt,
  Smartphone,
  Sparkles,
  Store,
  Truck,
  Watch,
} from 'lucide-react';

export const categories = [
  { id: 'electronics', name: 'Electronics', icon: Smartphone, count: 1240, image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80' },
  { id: 'fashion', name: 'Fashion', icon: Shirt, count: 890, image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=900&q=80' },
  { id: 'home', name: 'Home Living', icon: Home, count: 760, image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80' },
  { id: 'beauty', name: 'Beauty', icon: Sparkles, count: 430, image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80' },
  { id: 'computing', name: 'Computing', icon: Laptop, count: 520, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80' },
  { id: 'accessories', name: 'Accessories', icon: Watch, count: 650, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80' },
];

export const brands = [
  { id: 'aurora', name: 'Aurora', score: '4.8', followers: '1.2M', logo: 'A', color: 'bg-brand-600' },
  { id: 'zenith', name: 'Zenith', score: '4.7', followers: '820K', logo: 'Z', color: 'bg-market-mint' },
  { id: 'pixelcraft', name: 'PixelCraft', score: '4.9', followers: '640K', logo: 'P', color: 'bg-market-violet' },
  { id: 'urbanloom', name: 'UrbanLoom', score: '4.6', followers: '510K', logo: 'U', color: 'bg-market-coral' },
  { id: 'solace', name: 'Solace', score: '4.8', followers: '470K', logo: 'S', color: 'bg-market-amber' },
];

export const products = [
  {
    id: 'p-1001',
    name: 'Aurora X1 Pro 5G Smartphone',
    brand: 'Aurora',
    category: 'Electronics',
    price: 749,
    mrp: 899,
    rating: 4.8,
    reviews: 2840,
    stock: 42,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=900&q=80',
    ],
    description: 'Flagship 5G performance, studio-grade camera system, all-day battery, and immersive AMOLED display.',
  },
  {
    id: 'p-1002',
    name: 'ZenithBook Air 14 Laptop',
    brand: 'Zenith',
    category: 'Computing',
    price: 1199,
    mrp: 1399,
    rating: 4.7,
    reviews: 1620,
    stock: 18,
    badge: 'Prime Deal',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
    ],
    description: 'Ultra-light productivity laptop with crisp display, fast storage, and enterprise-grade build quality.',
  },
  {
    id: 'p-1003',
    name: 'Solace Noise Canceling Headphones',
    brand: 'Solace',
    category: 'Electronics',
    price: 249,
    mrp: 329,
    rating: 4.9,
    reviews: 3920,
    stock: 70,
    badge: 'Top Rated',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1545127398-14699f92334b?auto=format&fit=crop&w=900&q=80',
    ],
    description: 'Adaptive cancellation, spatial audio, plush ear cushions, and 40-hour battery for focused listening.',
  },
  {
    id: 'p-1004',
    name: 'UrbanLoom Performance Jacket',
    brand: 'UrbanLoom',
    category: 'Fashion',
    price: 129,
    mrp: 189,
    rating: 4.5,
    reviews: 860,
    stock: 115,
    badge: 'New Season',
    image: 'https://images.unsplash.com/photo-1548126032-079a0fb0099d?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1548126032-079a0fb0099d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=80',
    ],
    description: 'Weather-ready layered jacket with tailored fit, breathable panels, and premium hardware.',
  },
  {
    id: 'p-1005',
    name: 'PixelCraft 4K Creator Monitor',
    brand: 'PixelCraft',
    category: 'Computing',
    price: 499,
    mrp: 649,
    rating: 4.6,
    reviews: 1130,
    stock: 31,
    badge: 'Creator Pick',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?auto=format&fit=crop&w=900&q=80',
    ],
    description: 'Color-accurate 4K panel with USB-C dock, slim bezels, and smooth creative workflows.',
  },
  {
    id: 'p-1006',
    name: 'CasaCraft Modular Sofa Set',
    brand: 'CasaCraft',
    category: 'Home Living',
    price: 899,
    mrp: 1099,
    rating: 4.4,
    reviews: 540,
    stock: 12,
    badge: 'Limited Stock',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80',
    ],
    description: 'Flexible premium sofa modules with stain-resistant upholstery and supportive cushions.',
  },
  {
    id: 'p-1007',
    name: 'GlowLab Luxe Skin Ritual Kit',
    brand: 'GlowLab',
    category: 'Beauty',
    price: 86,
    mrp: 125,
    rating: 4.8,
    reviews: 2310,
    stock: 94,
    badge: 'Clean Beauty',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=80',
    ],
    description: 'Dermatologist-tested cleanser, serum, moisturizer, and SPF for a refined daily routine.',
  },
  {
    id: 'p-1008',
    name: 'PulseFit Elite Smartwatch',
    brand: 'PulseFit',
    category: 'Accessories',
    price: 199,
    mrp: 279,
    rating: 4.7,
    reviews: 1840,
    stock: 67,
    badge: 'Hot Deal',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=80',
    ],
    description: 'Advanced health tracking, sharp always-on display, payment support, and fast charging.',
  },
];

export const offers = [
  { title: 'Mega Market Days', detail: 'Up to 45% off electronics and smart devices', code: 'MEGA45', icon: BadgePercent },
  { title: 'Free Express Shipping', detail: 'On carts above $99 across select cities', code: 'FAST99', icon: Truck },
  { title: 'Vendor Launch Boost', detail: 'Extra 10% on new marketplace brands', code: 'NEW10', icon: Store },
  { title: 'Card Cashback', detail: 'Flat $30 cashback on premium cards', code: 'CARD30', icon: CreditCard },
];

export const orders = [
  { id: '#NM-10428', customer: 'Aarav Mehta', product: 'Aurora X1 Pro', status: 'Delivered', amount: 749, date: 'Jun 12, 2026' },
  { id: '#NM-10429', customer: 'Sarah Chen', product: 'ZenithBook Air', status: 'Processing', amount: 1199, date: 'Jun 13, 2026' },
  { id: '#NM-10430', customer: 'Maya Singh', product: 'Solace Headphones', status: 'Shipped', amount: 249, date: 'Jun 14, 2026' },
  { id: '#NM-10431', customer: 'Daniel Brooks', product: 'Creator Monitor', status: 'Pending', amount: 499, date: 'Jun 15, 2026' },
];

export const notifications = [
  { id: 1, title: 'Order shipped', text: 'Your Solace Headphones are on the way.', time: '8m ago' },
  { id: 2, title: 'Price dropped', text: 'Aurora X1 Pro is now 17% off.', time: '1h ago' },
  { id: 3, title: 'Vendor update', text: 'PixelCraft restocked creator displays.', time: '3h ago' },
];

export const dashboardStats = [
  { label: 'Revenue', value: '$248.6K', change: '+18.2%', icon: CreditCard },
  { label: 'Orders', value: '12,840', change: '+9.6%', icon: PackageCheck },
  { label: 'Inventory', value: '8,420', change: '-2.1%', icon: Boxes },
  { label: 'Support SLA', value: '98.4%', change: '+3.4%', icon: Headphones },
];

export const salesSeries = [
  { month: 'Jan', revenue: 44000, orders: 1800, users: 2200 },
  { month: 'Feb', revenue: 52000, orders: 2100, users: 2600 },
  { month: 'Mar', revenue: 48000, orders: 2050, users: 2950 },
  { month: 'Apr', revenue: 66000, orders: 2600, users: 3500 },
  { month: 'May', revenue: 74000, orders: 3100, users: 4100 },
  { month: 'Jun', revenue: 86000, orders: 3600, users: 4700 },
];

export const addresses = [
  { id: 1, label: 'Home', name: 'Aarav Mehta', line: '42 Lake View Road, Bengaluru, KA 560001', phone: '+91 98765 43210' },
  { id: 2, label: 'Office', name: 'Aarav Mehta', line: 'Nova Tower, MG Road, Bengaluru, KA 560025', phone: '+91 98765 43210' },
];

export const faqs = [
  { q: 'Can I use NovaMart as a vendor marketplace?', a: 'Yes. The frontend includes vendor product, inventory, order, payout, coupon, and reporting screens ready for API integration.' },
  { q: 'Does this UI include authentication logic?', a: 'No. Auth pages are UI-only and intentionally avoid backend behavior, token handling, or server logic.' },
  { q: 'Is dark mode supported?', a: 'Yes. The theme toggle stores the selected frontend preference locally through Redux state.' },
  { q: 'Are the dashboards responsive?', a: 'Yes. Tables, cards, charts, and navigation adapt for mobile, tablet, and desktop.' },
];
