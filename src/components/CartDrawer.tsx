import { motion } from 'motion/react';
import { X, Trash2, Plus, Minus, CreditCard, ShoppingBag, EyeOff, Sparkles } from 'lucide-react';
import { CartItem, Product } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const vat = Math.round(subtotal * 0.075); // 7.5% Nigerian VAT
  const deliveryFee = subtotal > 0 ? (subtotal > 800000 ? 0 : 5000) : 0; // Free delivery for high orders
  const total = subtotal + vat + deliveryFee;

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full"
        >
          {/* Header */}
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-cyan-600" />
              <h2 className="text-base font-extrabold text-slate-900">Your Basket</h2>
              <span className="bg-cyan-100 text-cyan-800 text-xs font-mono px-2 py-0.5 rounded-full font-bold">
                {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-slate-200 text-slate-500 hover:text-slate-700 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart item list */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="text-5xl">🛒</div>
                <h3 className="text-sm font-semibold text-slate-800">Your basket is empty</h3>
                <p className="text-slate-500 text-xs max-w-[240px] mx-auto leading-relaxed">
                  Browse products, add computer accessories, printers, desktops or Samsung devices to activate a secure checkout.
                </p>
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => {
                const stockLeft = item.product.stock;
                const isLimitReached = item.quantity >= stockLeft;

                return (
                  <div
                    key={item.product.id}
                    className="flex gap-4 p-3 bg-slate-50 border border-slate-150 rounded-xl"
                  >
                    {/* Thumbnail */}
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-white border border-slate-200 shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details content */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between">
                          <h4 className="font-semibold text-slate-900 text-xs sm:text-sm truncate pr-2">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="text-slate-400 hover:text-red-500 p-0.5"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[10px] text-cyan-600 uppercase font-mono font-bold tracking-wider -mt-0.5">
                          {item.product.category}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity handlers */}
                        <div className="flex items-center space-x-1.5 bg-white border border-slate-200.rounded-lg rounded-md p-0.5">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, -1)}
                            disabled={item.quantity <= 1}
                            className="p-1 rounded hover:bg-slate-105 hover:bg-slate-100 text-slate-500 disabled:text-slate-300 disabled:bg-transparent"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-mono font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 1)}
                            disabled={isLimitReached}
                            className="p-1 rounded hover:bg-slate-100 text-slate-500 disabled:text-slate-300 disabled:bg-transparent"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-xs text-slate-400 font-mono">
                            {item.quantity} × {formatNaira(item.product.price)}
                          </p>
                          <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                            {formatNaira(item.product.price * item.quantity)}
                          </p>
                        </div>
                      </div>

                      {/* Stock limit status note */}
                      {isLimitReached && (
                        <p className="text-[9px] text-amber-500 font-mono mt-1">
                          ⚠️ Maximum stock reached ({stockLeft} available)
                        </p>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Pricing summary Footer card */}
          {cartItems.length > 0 && (
            <div className="border-t border-slate-150 p-5 bg-slate-55 space-y-4">
              <div className="space-y-1.5 text-xs text-slate-500 font-mono">
                <div className="flex justify-between">
                  <span>Cart Subtotal</span>
                  <span className="text-slate-800 font-medium">{formatNaira(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>VAT (7.5%)</span>
                  <span className="text-slate-800 font-medium">{formatNaira(vat)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Dispatch</span>
                  <span className={`font-medium ${deliveryFee === 0 ? 'text-emerald-600' : 'text-slate-800'}`}>
                    {deliveryFee === 0 ? 'FREE' : formatNaira(deliveryFee)}
                  </span>
                </div>
                {deliveryFee === 0 && (
                  <p className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded text-center font-bold">
                    🎉 Free Dispatch Eligible (Orders &gt; ₦800k)
                  </p>
                )}
                <div className="border-t border-slate-100 my-2 pt-2 flex justify-between text-sm font-extrabold text-slate-900">
                  <span className="text-slate-800">Total Payable</span>
                  <span className="font-mono text-cyan-600">{formatNaira(total)}</span>
                </div>
              </div>

              {/* Secure Checkout button */}
              <button
                onClick={onCheckout}
                className="w-full py-2.5 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-700 hover:to-indigo-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md shadow-indigo-500/10 hover:shadow-lg transition flex items-center justify-center gap-2 group cursor-pointer"
              >
                <CreditCard className="w-4 h-4 group-hover:scale-110 transition" />
                <span>Checkout Secured via Paystack/Stripe</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-mono">
                <span>🔒 SSL Encrypted & Secure checkout gateway</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
