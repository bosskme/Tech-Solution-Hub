export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'laptops' | 'desktops' | 'printers' | 'toners' | 'accessories' | 'mobiles';
  brand: string;
  price: number;
  stock: number;
  image: string;
  specifications: string[];
}

export type OrderStatus = 'pending' | 'preparing' | 'dispatched' | 'delivered';

export interface OrderTimeline {
  status: OrderStatus;
  timestamp: string;
  note: string;
}

export interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
  whatsapp: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customer: CustomerDetails;
  items: {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
  }[];
  subtotal: number;
  vat: number;
  deliveryFee: number;
  total: number;
  paymentMethod: 'card' | 'bank_transfer';
  status: OrderStatus;
  timeline: OrderTimeline[];
  createdAt: string;
  invoiceNumber: string;
}

export interface EmailReceipt {
  id: string;
  orderId: string;
  recipientEmail: string;
  subject: string;
  body: string;
  sentAt: string;
}
