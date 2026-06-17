import { Product, Order } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  // Laptops
  {
    id: 'lap-001',
    name: 'HP EliteBook 840 G10',
    description: 'High-performance business laptop equipped with Intel Core i7, 16GB Ultra DDR5 RAM, and 512GB NVMe SSD. Dynamic 14-inch IPS anti-glare screen ideal for work and executive use.',
    category: 'laptops',
    brand: 'HP',
    price: 950000, // in Nigerian Naira (NGN)
    stock: 12,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&q=80',
    specifications: [
      'Intel Core i7 13th Gen',
      '16GB DDR5 memory',
      '512GB PCIe NVMe SSD',
      '14" FHD IPS display',
      'Windows 11 Pro'
    ]
  },
  {
    id: 'lap-002',
    name: 'Lenovo ThinkPad X1 Carbon Gen 11',
    description: 'Premier executive laptop crafted in premium carbon fiber. Lightweight build coupled with enterprise security and spectacular performance.',
    category: 'laptops',
    brand: 'Lenovo',
    price: 1850000,
    stock: 5,
    image: 'https://images.unsplash.com/photo-1496181130204-755241524eab?w=500&q=80',
    specifications: [
      'Intel Core i7 Evo platform',
      '32GB LPDDR5 RAM',
      '1TB Gen4 SSD',
      '14" WUXGA Anti-Glare',
      'Weight: 1.12kg'
    ]
  },
  // Desktops
  {
    id: 'desk-001',
    name: 'HP ProTower 290 G9',
    description: 'Highly expandable desktop microtower for corporate productivity. Ideal desktop solution for operations, invoicing, administrative tasks, and billing departments.',
    category: 'desktops',
    brand: 'HP',
    price: 520000,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80',
    specifications: [
      'Intel Core i5 12th Gen',
      '8GB DDR4 RAM',
      '1TB HDD / 256GB SSD',
      'Wired Keyboard & Mouse included',
      'FreeDOS (Ready for Win11)'
    ]
  },
  {
    id: 'desk-002',
    name: 'Dell OptiPlex 7010 Micro SF',
    description: 'Ultra-compact space-saving micro computer. High dependability rating, low electricity draw, perfect for business offices.',
    category: 'desktops',
    brand: 'Dell',
    price: 480000,
    stock: 3,
    image: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=500&q=80',
    specifications: [
      'Intel Core i5-13500T',
      '16GB DDR5 RAM',
      '512GB NVMe SSD',
      'WiFi 6E + Bluetooth',
      'Dell Active Optical Mouse'
    ]
  },
  // Printers
  {
    id: 'prnt-001',
    name: 'HP LaserJet Pro MFP M428fdw',
    description: 'Wireless monochrome laser printer, high-speed dual-sided duplex printing, copy, scan and fax utility. Ideal for demanding Nigerian tech solution workspaces.',
    category: 'printers',
    brand: 'HP',
    price: 395000,
    stock: 6,
    image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=500&q=80',
    specifications: [
      'Print speed up to 40 ppm',
      'Dual band WiFi, ethernet',
      '50-sheet ADF scan',
      'Secure PIN boot release',
      'Uses HP 59A/59X Toners'
    ]
  },
  {
    id: 'prnt-002',
    name: 'Epson EcoTank L3250 WiFi',
    description: 'Color multifunction ink tanker printer. Extremely low cost-per-page printing, wireless connection with smart app control.',
    category: 'printers',
    brand: 'Epson',
    price: 285000,
    stock: 14,
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=500&q=80',
    specifications: [
      'Ultra high-capacity ink tanks',
      'Up to 4,500 pages in black ink',
      'WiFi Direct & Epson Connect',
      'Borderles photo printing 10x15cm',
      'Compact space-saving design'
    ]
  },
  // Toners
  {
    id: 'ton-001',
    name: 'HP 85A Black LaserJet Toner (CE285A)',
    description: 'Genuine HP LaserJet toner cartridges produce sharp, rich monochrome documents with professional resolution and premium density.',
    category: 'toners',
    brand: 'HP',
    price: 45000,
    stock: 45,
    image: 'https://images.unsplash.com/photo-1594901851111-e63bd0b73df0?w=500&q=80', // replacement illustration image
    specifications: [
      'Mono page yield: ~1,600 pages',
      'Compatible with HP LaserJet P1102, M1212',
      'Genuine HP Smart technology',
      'Zero smudge guarantee'
    ]
  },
  {
    id: 'ton-002',
    name: 'HP 59A JetIntelligence Toner (CF259A)',
    description: 'High-speed toner output featuring intelligent low-wear material. Exceptional professional pages matching printer speeds.',
    category: 'toners',
    brand: 'HP',
    price: 78000,
    stock: 22,
    image: 'https://images.unsplash.com/photo-1594901851111-e63bd0b73df0?w=500&q=80',
    specifications: [
      'Page yield: ~3,000 pages',
      'Compatible with LaserJet M404, M428',
      'Anti-fraud technology tracking',
      'Recyclable construction material'
    ]
  },
  // Accessories
  {
    id: 'acc-001',
    name: 'APC Easy UPS 1000VA Surge Protector',
    description: 'Heavy duty uninterruptible power supply (UPS) with dynamic surge filters. Essential protection for desktops and laptops against Nigerian power grid instability.',
    category: 'accessories',
    brand: 'APC',
    price: 115000,
    stock: 15,
    image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=500&q=80',
    specifications: [
      'Power capacity: 600 Watts / 1000VA',
      '4 protected outlets, IEC style',
      'AVR (Automatic Voltage Regulation)',
      'Acoustic low voltage alarms'
    ]
  },
  {
    id: 'acc-002',
    name: 'Logitech MK270 Wireless Keyboard Combo',
    description: 'Industry-standard ultra durable wireless keyboard and reliable optical mouse combo complete with USB nano dongle.',
    category: 'accessories',
    brand: 'Logitech',
    price: 32000,
    stock: 30,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80',
    specifications: [
      '2.4GHz interference-free connection',
      'Up to 10-meter operational range',
      'Spill-resistant robust design',
      'Up to 36-month battery shelf-life'
    ]
  },
  // Mobiles
  {
    id: 'mob-001',
    name: 'Samsung Galaxy S24 Ultra 5G',
    description: 'Superb android flagship featuring massive 200MP camera, built-in S-Pen, and durable titanium outer framing.',
    category: 'mobiles',
    brand: 'Samsung',
    price: 1650000,
    stock: 4,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&q=80',
    specifications: [
      'AI live-translation features',
      'Snapdragon 8 Gen 3 for Galaxy',
      '12GB RAM, 512GB storage',
      '6.8-inch Dynamic AMOLED 2X',
      'Titanium Shield coating'
    ]
  },
  {
    id: 'mob-002',
    name: 'Samsung Galaxy A55 5G',
    description: 'Premium midgrade powerhouse. Exceptional metallic finish, durable IP67 dust/water build, and incredible triple camera setup.',
    category: 'mobiles',
    brand: 'Samsung',
    price: 540000,
    stock: 9,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&q=80',
    specifications: [
      'Exynos 1480 Octa-core',
      '8GB RAM, 256GB storage',
      '50MP main with OIS protection',
      '5000mAh battery, 25W charging',
      'Corning Gorilla Glass Victus+'
    ]
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-9842',
    invoiceNumber: 'INV-2026-001',
    customer: {
      name: 'Adewale Balogun',
      email: 'adewale.balogun@gmail.com',
      phone: '+234 809 111 2233',
      address: '22 Herbert Macaulay Way, Yaba, Lagos',
      whatsapp: '+2348091112233'
    },
    items: [
      { productId: 'lap-001', productName: 'HP EliteBook 840 G10', price: 950000, quantity: 1 },
      { productId: 'ton-001', productName: 'HP 85A Black LaserJet Toner (CE285A)', price: 45000, quantity: 2 }
    ],
    subtotal: 1040000,
    vat: 78000, // 7.5% NGN VAT
    deliveryFee: 5000,
    total: 1123000,
    paymentMethod: 'card',
    status: 'delivered',
    createdAt: '2026-06-11T14:24:00Z',
    timeline: [
      { status: 'pending', timestamp: '2026-06-11T14:24:00Z', note: 'Order placed via secure Card payment' },
      { status: 'preparing', timestamp: '2026-06-11T15:10:00Z', note: 'Inventory verified, items packaged for transit' },
      { status: 'dispatched', timestamp: '2026-06-12T09:30:00Z', note: 'Dispatched to Lagos mainland delivery route with Peter (+2348012345678)' },
      { status: 'delivered', timestamp: '2026-06-12T15:45:00Z', note: 'Package handed over and verified by customer' }
    ]
  },
  {
    id: 'ORD-9751',
    invoiceNumber: 'INV-2026-002',
    customer: {
      name: 'Chinedu Okafor',
      email: 'chinedu.o@outlook.com',
      phone: '+234 812 444 5566',
      address: '7 Trans Amadi Industrial Layout, Port Harcourt',
      whatsapp: '+2348124445566'
    },
    items: [
      { productId: 'mob-001', productName: 'Samsung Galaxy S24 Ultra 5G', price: 1650000, quantity: 1 }
    ],
    subtotal: 1650000,
    vat: 123750,
    deliveryFee: 15000, // higher out of state delivery
    total: 1788750,
    paymentMethod: 'bank_transfer',
    status: 'preparing',
    createdAt: '2026-06-16T11:05:00Z',
    timeline: [
      { status: 'pending', timestamp: '2026-06-16T11:05:00Z', note: 'Bank transfer pending confirmation' },
      { status: 'preparing', timestamp: '2026-06-17T09:00:00Z', note: 'Transfer verified by accounts. Order queued for dispatch' }
    ]
  }
];

// Historical monthly sales reports
export const SALES_BY_MONTH_RECHART_DATA = [
  { name: 'Jan 2026', Sales: 4200000, Orders: 8 },
  { name: 'Feb 2026', Sales: 5100000, Orders: 11 },
  { name: 'Mar 2026', Sales: 4800000, Orders: 9 },
  { name: 'Apr 2026', Sales: 6900000, Orders: 14 },
  { name: 'May 2026', Sales: 8200000, Orders: 17 },
  { name: 'Jun 2026', Sales: 9800000, Orders: 22 }
];

export const SALES_BY_CATEGORY_DATA = [
  { name: 'Laptops', value: 3750000, count: 4 },
  { name: 'Mobile Devices', value: 2190000, count: 5 },
  { name: 'Printers', value: 1360000, count: 4 },
  { name: 'Desktops', value: 1000000, count: 2 },
  { name: 'Accessories', value: 450000, count: 18 },
  { name: 'Toners', value: 310000, count: 6 }
];
