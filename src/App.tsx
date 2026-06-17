/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { INITIAL_PRODUCTS, INITIAL_ORDERS } from './data';
import { Product, Order, CartItem, OrderStatus, EmailReceipt } from './types';
import Navbar from './components/Navbar';
import StoreFront from './components/StoreFront';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderTracker from './components/OrderTracker';
import AdminInventory from './components/AdminInventory';
import AdminDashboard from './components/AdminDashboard';
import WhatsAppWidget from './components/WhatsAppWidget';
import AdminLoginModal from './components/AdminLoginModal';
import { RefreshCw, Database, LogOut } from 'lucide-react';

export default function App() {
  // Sync state with LocalStorage for durable operations
  const [products, setProducts] = useState<Product[]>(() => {
    const stored = localStorage.getItem('tsh_products');
    return stored ? JSON.parse(stored) : INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const stored = localStorage.getItem('tsh_orders');
    return stored ? JSON.parse(stored) : INITIAL_ORDERS;
  });

  const [emails, setEmails] = useState<EmailReceipt[]>(() => {
    const stored = localStorage.getItem('tsh_emails');
    if (stored) return JSON.parse(stored);
    
    // baseline tax compliant receipt seed
    return [
      {
        id: 'MSG-0012',
        orderId: 'ORD-9842',
        recipientEmail: 'adewale.balogun@gmail.com',
        subject: 'Tax Receipt INV-2026-001 (Tech Solution Hub Order)',
        body: `Dear Adewale Balogun,

Thank you for your purchase with Tech Solution Hub! Your receipt INV-2026-001 has been registered.

====== GADGET CHECKLIST ======
• HP EliteBook 840 G10 (1) - ₦950,000
• HP 85A Black LaserJet Toner (2) - ₦90,000
==============================
Subtotal Value: ₦1,040,000
FIRS NGN VAT (7.5%): ₦78,000
Fulfillment Courier: ₦5,000
------------------------------
Final Settled Bill: ₦1,123,000

Recipient Delivery Route:
22 Herbert Macaulay Way, Yaba, Lagos

Our dispatcher Peter is on route with the items. Contact: +234 801 234 5678.
Sincerely,
Authorized Billing Ledger, Tech Solution Hub Nigeria`,
        sentAt: '2026-06-11T14:25:10Z'
      }
    ];
  });

  const [cart, setCart] = useState<{ [productId: string]: number }>({});
  const [activeTab, setActiveTab] = useState<'shop' | 'track' | 'admin'>('shop');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('tsh_admin_auth') === 'true';
  });
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);

  // Sync state modifications to disk
  useEffect(() => {
    localStorage.setItem('tsh_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('tsh_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('tsh_emails', JSON.stringify(emails));
  }, [emails]);

  // Derive cart items
  const cartItemsCount = useMemo(() => {
    return Object.values(cart).reduce((a: number, b: number) => a + b, 0);
  }, [cart]);

  const mappedCartItems = useMemo<CartItem[]>(() => {
    return Object.entries(cart)
      .map(([id, quantity]) => {
        const prod = products.find(p => p.id === id);
        if (!prod) return null;
        return { product: prod, quantity };
      })
      .filter((item): item is CartItem => item !== null);
  }, [cart, products]);

  // Inventory Adjustments
  const handleAddToCart = (product: Product) => {
    if (product.stock <= 0) {
      alert('This hardware SKU is temporarily out of storage stock');
      return;
    }

    setCart(prev => {
      const currentCount = prev[product.id] || 0;
      if (currentCount >= product.stock) {
        alert(`Cannot add more. Only ${product.stock} units remaining in inventory.`);
        return prev;
      }
      return {
        ...prev,
        [product.id]: currentCount + 1
      };
    });
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    const prod = products.find(p => p.id === productId);
    if (!prod) return;

    setCart(prev => {
      const current = prev[productId] || 0;
      const next = current + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      if (next > prod.stock) {
        alert(`We have only ${prod.stock} units of this device in stock.`);
        return prev;
      }
      return {
        ...prev,
        [productId]: next
      };
    });
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart(prev => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  };

  // Checkout Fulfillment State transitions
  const handleOrderPayoutCompleted = (newOrder: Order) => {
    // 1. Decrement inventory quantities
    setProducts(prevProducts => {
      return prevProducts.map(currentProduct => {
        const subItem = newOrder.items.find(item => item.productId === currentProduct.id);
        if (subItem) {
          return {
            ...currentProduct,
            stock: Math.max(0, currentProduct.stock - subItem.quantity)
          };
        }
        return currentProduct;
      });
    });

    // 2. Insert order record
    setOrders(prev => [newOrder, ...prev]);

    // 3. Dispatch automated invoice receipt log
    const itemsChecklistMsg = newOrder.items
      .map(it => `• ${it.productName} (${it.quantity}) - ₦${it.price.toLocaleString('en-NG')}`)
      .join('\n');

    const calculatedSubStr = newOrder.subtotal.toLocaleString('en-NG');
    const calculatedVatStr = newOrder.vat.toLocaleString('en-NG');
    const calculatedFeeStr = newOrder.deliveryFee === 0 ? 'FREE' : `₦${newOrder.deliveryFee.toLocaleString('en-NG')}`;
    const calculatedTotalStr = newOrder.total.toLocaleString('en-NG');

    const dispatchedMailReceipt: EmailReceipt = {
      id: `MSG-${Math.floor(1000 + Math.random() * 9000)}`,
      orderId: newOrder.id,
      recipientEmail: newOrder.customer.email,
      subject: `E-Invoice and Purchase Affirmation for Invoice ${newOrder.invoiceNumber}`,
      body: `Dear ${newOrder.customer.name},

Your payment of ₦${calculatedTotalStr} has been successfully credited and verified.

Receipt Dockets:
Invoice Reference: ${newOrder.invoiceNumber}
Order Reference: ${newOrder.id}
Filing Date: ${new Date(newOrder.createdAt).toLocaleString('en-NG')}
Clearing Channel: SSL Secure Gateway (Stripe/Paystack)

========= COMMODITY CHECKLIST =========
${itemsChecklistMsg}
=======================================
Invoice Subtotal: ₦${calculatedSubStr}
FIRS VAT Rate (7.5%): ₦${calculatedVatStr}
Delivery Dispatch: ${calculatedFeeStr}
---------------------------------------
Total Cleared Bill: ₦${calculatedTotalStr}

Delivery Coordinates:
${newOrder.customer.address}

Your tracking corridor is now active on techsolutionhub.com.ng. Input your order ID "${newOrder.id}" to monitor dispatch courier timelines!

Warm Regards,
Billing & Corporate Clearance, Tech Solution Hub Nigeria
sales@techsolutionhub.com.ng`,
      sentAt: new Date().toISOString()
    };

    setEmails(prevMails => [dispatchedMailReceipt, ...prevMails]);

    // 4. Reset Cart
    setCart({});
    setIsCartOpen(false);
    setIsCheckoutOpen(false);

    // Show completion notification
    setToastMessage(`🎉 Order ${newOrder.id} placed! Receipt emailed to ${newOrder.customer.email}.`);
    setTimeout(() => setToastMessage(null), 5000);

    // Pivot view to Track Order
    setActiveTab('track');
  };

  // Status transitions update (Admin Controller)
  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatus, note: string) => {
    setOrders(prevOrders => {
      return prevOrders.map(o => {
        if (o.id === orderId) {
          const newTimelineItem = {
            status: newStatus,
            timestamp: new Date().toISOString(),
            note: note
          };
          return {
            ...o,
            status: newStatus,
            timeline: [...o.timeline, newTimelineItem]
          };
        }
        return o;
      });
    });

    setToastMessage(`🚚 Order ${orderId} Status switched to "${newStatus}"`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Admin edits / additions to Product catalog
  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
    setToastMessage(`📦 SKU ${newProduct.id} Added to catalogue`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    setToastMessage(`✏️ Hardware stock updated dynamically`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    setToastMessage(`🗑️ SKU removed from listing`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleResetSystemDemo = () => {
    if (confirm('Clear custom changes and restore baseline seed-stocks?')) {
      localStorage.removeItem('tsh_products');
      localStorage.removeItem('tsh_orders');
      localStorage.removeItem('tsh_emails');
      setProducts(INITIAL_PRODUCTS);
      setOrders(INITIAL_ORDERS);
      setCart({});
      window.location.reload();
    }
  };

  // Compile Recharts report models
  const monthlyRechartsReport = useMemo(() => {
    // Inject current months pricing totals dynamically into chart
    const currentOrdersRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const updatedMonths = [
      { name: 'Jan 2026', Sales: 4200000 },
      { name: 'Feb 2026', Sales: 5100000 },
      { name: 'Mar 2026', Sales: 4800000 },
      { name: 'Apr 2026', Sales: 6900000 },
      { name: 'May 2026', Sales: 8200000 },
      { name: 'Jun 2026', Sales: 9800000 + currentOrdersRevenue }
    ];
    return updatedMonths;
  }, [orders]);

  const categoryRechartsReport = useMemo(() => {
    const counts: { [cat: string]: number } = {
      laptops: 3750000,
      mobiles: 2190000,
      printers: 1360000,
      desktops: 1000000,
      accessories: 450000,
      toners: 310000
    };

    // Append current purchases values dynamically to matching categories
    orders.forEach(o => {
      o.items.forEach(it => {
        const prod = products.find(p => p.id === it.productId);
        if (prod) {
          const categoryName = prod.category;
          counts[categoryName] = (counts[categoryName] || 0) + (it.price * it.quantity);
        }
      });
    });

    return [
      { name: '💻 Laptops', value: counts.laptops },
      { name: '📱 Mobiles', value: counts.mobiles },
      { name: '🖨️ Printers', value: counts.printers },
      { name: '🖥️ Desktops', value: counts.desktops },
      { name: '🔋 Accessories', value: counts.accessories },
      { name: '🧪 Toners', value: counts.toners }
    ];
  }, [orders, products]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between font-sans selection:bg-cyan-500/10">
      
      {/* Dynamic Toast overlay banners */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 border border-slate-800 text-white font-semibold text-xs py-2 px-5 rounded-2xl shadow-2xl tracking-wide flex items-center gap-2 animate-bounce">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" /> {toastMessage}
        </div>
      )}

      {/* Primary navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartItemsCount}
        onOpenCart={() => setIsCartOpen(true)}
        isAdminAuthenticated={isAdminAuthenticated}
        onShowAdminLogin={() => setIsAdminLoginOpen(true)}
      />

      {/* Main workspace container viewports */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'shop' && (
          <StoreFront
            products={products}
            onAddToCart={handleAddToCart}
            cartItems={cart}
          />
        )}

        {activeTab === 'track' && (
          <OrderTracker orders={orders} />
        )}

        {activeTab === 'admin' && isAdminAuthenticated && (
          <div className="space-y-8">
            {/* Admin toggle tabs selection */}
            <div className="border-b border-slate-200 pb-3 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                  <span className="p-2 bg-indigo-50 border border-indigo-150 rounded-xl text-indigo-700 w-9 h-9 flex items-center justify-center">🔑</span> Setup & Inventory Admin Portal
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mt-1">Real-time stock adjustments, sales reports spreadsheets visualizations, and email receipt server outboxes.</p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handleResetSystemDemo}
                  className="px-3 py-1.5 border border-slate-200 hover:bg-slate-100 rounded-xl text-[11px] font-bold text-slate-600 transition flex items-center gap-1.5 cursor-pointer"
                  title="Restore Seed Data"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-indigo-650" /> Restore Baseline Stock
                </button>
                <button
                  onClick={() => {
                    setIsAdminAuthenticated(false);
                    localStorage.removeItem('tsh_admin_auth');
                    setActiveTab('shop');
                    setToastMessage('🔒 Administrative session safely closed.');
                    setTimeout(() => setToastMessage(null), 3000);
                  }}
                  className="px-3 py-1.5 border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 rounded-xl text-[11px] font-bold transition flex items-center gap-1.5 cursor-pointer"
                  title="Close administrative session"
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-500" /> Close Portal Session
                </button>
              </div>
            </div>

            {/* Dashboard Visual Reporting */}
            <AdminDashboard
              orders={orders}
              emails={emails}
              products={products}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              monthlyTrendData={monthlyRechartsReport}
              categoryData={categoryRechartsReport}
            />

            {/* Product Catalogue Editors */}
            <div className="pt-8 border-t border-slate-200">
              <div className="pb-3 text-slate-800">
                <h4 className="font-extrabold text-base flex items-center gap-2">
                  <Database className="w-5 h-5 text-indigo-600" /> Catalogue SKUs & Resource Management
                </h4>
                <p className="text-xs text-slate-500">Edit price parameters, restock quantities, or insert brand new commodities listed in front store.</p>
              </div>
              <AdminInventory
                products={products}
                onAddProduct={handleAddProduct}
                onUpdateProduct={handleUpdateProduct}
                onDeleteProduct={handleDeleteProduct}
              />
            </div>
          </div>
        )}
      </main>

      {/* Standard interactive slider card drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={mappedCartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* SSL Credit checkout dialog forms */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={mappedCartItems}
        onOrderCompleted={handleOrderPayoutCompleted}
      />

      {/* Floating help triggers */}
      <WhatsAppWidget />

      {/* Standard footer details */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-6 text-center text-xs font-mono tracking-wide mt-12 select-none">
        <p className="cursor-pointer hover:text-slate-200 transition" onDoubleClick={() => setIsAdminLoginOpen(true)}>
          © 2026 Tech Solution Hub Group Ltd | techsolutionhub.com.ng
        </p>
        <p className="text-[10px] text-slate-500 mt-1">Lekki Phase 1, Lagos, Nigeria. Security Certified PCI-DSS & ISO 27001 Gateway.</p>
      </footer>

      {/* Admin Login Authenticator Lock */}
      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onLoginSuccess={() => {
          setIsAdminAuthenticated(true);
          localStorage.setItem('tsh_admin_auth', 'true');
          setActiveTab('admin');
          setToastMessage('🔐 Administrative authentication succeeded!');
          setTimeout(() => setToastMessage(null), 3500);
        }}
      />
    </div>
  );
}
