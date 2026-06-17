import { ShoppingCart, Laptop, ShieldCheck, HelpCircle } from 'lucide-react';

interface NavbarProps {
  activeTab: 'shop' | 'track' | 'admin';
  setActiveTab: (tab: 'shop' | 'track' | 'admin') => void;
  cartCount: number;
  onOpenCart: () => void;
  isAdminAuthenticated: boolean;
  onShowAdminLogin: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  isAdminAuthenticated,
  onShowAdminLogin
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-slate-900 border-b border-slate-800 text-white backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Slogan - Double-click is the hidden trigger */}
          <div
            className="flex items-center space-x-3 cursor-pointer select-none"
            onClick={() => setActiveTab('shop')}
            onDoubleClick={onShowAdminLogin}
            title="Tech Solution Hub | Double-click logo for secure access"
          >
            <div className="p-2 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-lg shadow-md shadow-cyan-500/10">
              <Laptop className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                Tech Solution Hub
              </h1>
              <p className="text-[10px] text-cyan-400 font-mono tracking-wider uppercase -mt-0.5">
                techsolutionhub.com.ng / Store
              </p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex space-x-2">
            <button
              onClick={() => setActiveTab('shop')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'shop'
                  ? 'bg-slate-800 text-white shadow-inner font-semibold border border-slate-700/50'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              Shop Hardware
            </button>
            <button
              onClick={() => setActiveTab('track')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'track'
                  ? 'bg-slate-800 text-white shadow-inner font-semibold border border-slate-700/50'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              Track Order
            </button>
            {isAdminAuthenticated && (
              <button
                onClick={() => setActiveTab('admin')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-1.5 ${
                  activeTab === 'admin'
                    ? 'bg-cyan-950 text-cyan-200 shadow-inner font-semibold border border-cyan-800/50'
                    : 'text-slate-300 hover:text-cyan-400 hover:bg-cyan-950/20'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span>Admin Control</span>
              </button>
            )}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center space-x-3">
            {/* Header Help */}
            <button
              onClick={() => setActiveTab('track')}
              className="text-xs text-slate-400 hover:text-slate-200 px-2 py-1 border border-slate-700 rounded mr-2 hidden sm:block"
            >
              Real-time Invoicing & Support
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700/80 rounded-full text-slate-200 hover:text-white transition-all transform hover:scale-105"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-pulse border border-slate-900 shadow-md">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav rail */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-800 py-2 bg-slate-950">
        <button
          onClick={() => setActiveTab('shop')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg text-xs font-medium ${
            activeTab === 'shop' ? 'text-cyan-400 font-semibold' : 'text-slate-400'
          }`}
        >
          <span className="text-sm">🛒</span>
          <span>Shop</span>
        </button>
        <button
          onClick={() => setActiveTab('track')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg text-xs font-medium ${
            activeTab === 'track' ? 'text-cyan-400 font-semibold' : 'text-slate-400'
          }`}
        >
          <span className="text-sm">📦</span>
          <span>Track</span>
        </button>
        {isAdminAuthenticated && (
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex flex-col items-center py-1 px-3 rounded-lg text-xs font-medium ${
              activeTab === 'admin' ? 'text-cyan-400 font-semibold' : 'text-slate-400'
            }`}
          >
            <span className="text-sm">🔑</span>
            <span>Admin</span>
          </button>
        )}
      </div>
    </header>
  );
}
