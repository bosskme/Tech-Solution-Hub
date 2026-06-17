import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, ShoppingCart, Info, AlertTriangle, Check, RefreshCw } from 'lucide-react';
import { Product } from '../types';

interface StoreFrontProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  cartItems: { [productId: string]: number };
}

type CategoryFilter = 'all' | 'laptops' | 'desktops' | 'printers' | 'toners' | 'accessories' | 'mobiles';

export default function StoreFront({ products, onAddToCart, cartItems }: StoreFrontProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'stock-asc'>('default');
  const [showInStockOnly, setShowInStockOnly] = useState(false);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  // Extract unique brands for filtering option
  const brands = useMemo(() => {
    const set = new Set(products.map(p => p.brand));
    return ['all', ...Array.from(set)];
  }, [products]);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    let result = products.filter(product => {
      // Search text filter
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.specifications.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));

      // Category filter
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;

      // Brand filter
      const matchesBrand = selectedBrand === 'all' || product.brand === selectedBrand;

      // In stock only filter
      const matchesStock = !showInStockOnly || product.stock > 0;

      return matchesSearch && matchesCategory && matchesBrand && matchesStock;
    });

    // Sort operations
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'stock-asc') {
      result.sort((a, b) => a.stock - b.stock);
    }

    return result;
  }, [products, searchQuery, selectedCategory, selectedBrand, showInStockOnly, sortBy]);

  const handleAddToCartWithFeedback = (product: Product) => {
    onAddToCart(product);
    setAddedProductId(product.id);
    setTimeout(() => {
      setAddedProductId(null);
    }, 1200);
  };

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="space-y-8">
      {/* Banner / Hero Hero Section representing Tech Solution Hub Store */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-8 sm:p-12 text-center md:text-left">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(6,182,212,0.1),transparent)] pointer-events-none" />
        <div className="relative max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" /> Official Hub Hardware Store
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            High-Performance Gadgets & <span className="text-cyan-400">IT Infrastructure Solutions</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Order premium laptops, printers, genuine HP toners, high-uptime APC ups solutions and Samsung devices with secure instantaneous invoicing, real-time dispatch tracking, and live WhatsApp support.
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2 text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1">🛡️ 100% Genuine Tech</span>
            <span className="flex items-center gap-1">⚡ Next-Day Delivery across NG</span>
            <span className="flex items-center gap-1">📄 Integrated e-Invoicing</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar Section */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Search Box */}
          <div className="lg:col-span-4 relative">
            <Search className="absolute left-3.5 top-3 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search HP laptops, Desktops, Toners, Samsung..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/15 focus:outline-none text-sm transition-all bg-slate-50/50"
            />
          </div>

          {/* Brand Selector */}
          <div className="lg:col-span-3">
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-cyan-500 focus:outline-none text-sm bg-slate-50/50 cursor-pointer capitalize text-slate-600 font-medium"
            >
              <option value="all">All Brands / Vendors</option>
              {brands.filter(b => b !== 'all').map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>

          {/* Sort Selector */}
          <div className="lg:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-cyan-500 focus:outline-none text-sm bg-slate-50/50 cursor-pointer text-slate-600 font-medium"
            >
              <option value="default">Sort by: Default Sorting</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="stock-asc">Priority: Low Stock Alert</option>
            </select>
          </div>

          {/* In Stock toggle checkbox */}
          <div className="lg:col-span-2 flex items-center justify-start lg:justify-end">
            <label className="flex items-center space-x-2.5 cursor-pointer text-slate-600 font-medium text-xs sm:text-sm select-none">
              <input
                type="checkbox"
                checked={showInStockOnly}
                onChange={(e) => setShowInStockOnly(e.target.checked)}
                className="rounded border-slate-300 text-cyan-600 focus:ring-cyan-500/30 w-4 h-4 cursor-pointer"
              />
              <span>In Stock Only</span>
            </label>
          </div>
        </div>

        {/* Category horizontal scrolling chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-200">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-slate-900 border border-slate-900 text-white shadow-sm'
                : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300'
            }`}
          >
            All Hardware
          </button>
          {[
            { id: 'laptops', label: '💻 Laptops' },
            { id: 'desktops', label: '🖥️ Desktops' },
            { id: 'printers', label: '🖨️ Printers' },
            { id: 'toners', label: '🧪 Ink & Toners' },
            { id: 'accessories', label: '🔋 IT Accessories' },
            { id: 'mobiles', label: '📱 Mobile Devices' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 border border-indigo-700 text-white shadow-sm'
                  : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid display products */}
      {filteredProducts.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-slate-50 border border-slate-200 max-w-md mx-auto space-y-3">
          <div className="text-4xl">🔍</div>
          <h3 className="text-base font-bold text-slate-800">No hardware found matching search</h3>
          <p className="text-slate-500 text-xs sm:text-sm">
            Try adjusting your brand drop down, clearing filters or searching for specifications such as "DDR5" or " i7".
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setSelectedBrand('all');
              setShowInStockOnly(false);
            }}
            className="mt-2 text-cyan-600 hover:text-cyan-700 font-semibold text-xs flex items-center justify-center gap-1 mx-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Clear All Filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const itemsInCartCount = cartItems[product.id] || 0;
              const hasLowStock = product.stock > 0 && product.stock <= 5;
              const isOutOfStock = product.stock <= 0;

              return (
                <motion.div
                  id={`prod-card-${product.id}`}
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col group"
                >
                  {/* Image wrapper */}
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Stock Alert Badge overlay */}
                    {isOutOfStock ? (
                      <span className="absolute top-3 left-3 bg-red-600 text-white font-mono uppercase text-[9px] font-bold px-2 py-1 rounded shadow-md">
                        Out of Stock
                      </span>
                    ) : hasLowStock ? (
                      <span className="absolute top-3 left-3 bg-amber-500 text-slate-900 font-mono text-[9px] font-extrabold px-2 py-1 rounded shadow-md flex items-center gap-1 animate-pulse">
                        <AlertTriangle className="w-3 h-3" /> Low Stock
                      </span>
                    ) : (
                      <span className="absolute top-3 left-3 bg-emerald-600/90 text-white font-mono text-[9px] font-bold px-2 py-1 rounded">
                        Available
                      </span>
                    )}

                    {/* Brand indicator badge */}
                    <span className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-slate-100 font-medium text-[10px] px-2.5 py-0.5 rounded-full capitalize">
                      {product.brand}
                    </span>
                  </div>

                  {/* Product Details info body */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-cyan-500 uppercase font-bold tracking-wider font-mono">
                        {product.category}
                      </span>
                      <h3 className="font-bold text-slate-900 tracking-tight text-[15px] leading-snug line-clamp-2">
                        {product.name}
                      </h3>
                      <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                        {product.description}
                      </p>
                    </div>

                    {/* Specifications key-value bullets style */}
                    <div className="pt-2 border-t border-slate-100/80">
                      <p className="text-[10px] text-slate-400 font-mono font-bold uppercase mb-1">Key Specs:</p>
                      <ul className="text-[11px] text-slate-600 space-y-0.5">
                        {product.specifications.slice(0, 3).map((spec, i) => (
                          <li key={i} className="truncate flex items-start gap-1">
                            <span className="text-cyan-500 mt-0.5">•</span>
                            <span className="truncate">{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Price and Add button area */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        {/* Price formatted */}
                        <p className="text-lg font-extrabold text-slate-900 tracking-tight">
                          {formatNaira(product.price)}
                        </p>
                        {/* Stock quantity note */}
                        <p className={`text-[10px] font-mono mt-0.5 ${
                          isOutOfStock ? 'text-red-500' : hasLowStock ? 'text-amber-500' : 'text-slate-400'
                        }`}>
                          {isOutOfStock ? 'Out of stock' : `${product.stock} units left`}
                        </p>
                      </div>

                      <button
                        onClick={() => handleAddToCartWithFeedback(product)}
                        disabled={isOutOfStock}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                          isOutOfStock
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                            : addedProductId === product.id
                            ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/10 scale-95'
                            : 'bg-slate-900 hover:bg-slate-800 text-white hover:shadow-md'
                        }`}
                      >
                        {addedProductId === product.id ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Added!
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-3.5 h-3.5" /> Buy Store
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
