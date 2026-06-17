import React, { useState } from 'react';
import { Plus, Edit2, Trash2, ArrowUpRight, Search, Settings, Archive, AlertCircle, ShoppingBag, Check } from 'lucide-react';
import { Product } from '../types';

interface AdminInventoryProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
}

export default function AdminInventory({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct
}: AdminInventoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form Fields
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<'laptops' | 'desktops' | 'printers' | 'toners' | 'accessories' | 'mobiles'>('laptops');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);
  const [image, setImage] = useState('');
  const [specs, setSpecs] = useState('');

  // Search filtering
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const resetFields = () => {
    setId('');
    setName('');
    setDescription('');
    setCategory('laptops');
    setBrand('');
    setPrice(0);
    setStock(0);
    setImage('https://images.unsplash.com/photo-1547082299-de196ea013d6?w=500&q=80');
    setSpecs('');
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !brand.trim() || price <= 0 || stock < 0) {
      alert('Must complete name, brand, valid positive pricing, and non-negative stock levels');
      return;
    }

    const newProduct: Product = {
      id: id.trim() || `prod-${Date.now()}`,
      name: name.trim(),
      description: description.trim() || 'No description supplied',
      category: category,
      brand: brand.trim(),
      price: price,
      stock: stock,
      image: image.trim() || 'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=500&q=80',
      specifications: specs.split(',').map(s => s.trim()).filter(s => s.length > 0)
    };

    onAddProduct(newProduct);
    resetFields();
    setShowAddForm(false);
  };

  const handleEditProductSetup = (product: Product) => {
    setEditingProduct(product);
    setId(product.id);
    setName(product.name);
    setDescription(product.description);
    setCategory(product.category);
    setBrand(product.brand);
    setPrice(product.price);
    setStock(product.stock);
    setImage(product.image);
    setSpecs(product.specifications.join(', '));
    setShowAddForm(false);
  };

  const handleSaveEditProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !brand.trim() || price <= 0) {
      alert('Invalid edit entries');
      return;
    }

    const updatedProduct: Product = {
      id: id,
      name: name.trim(),
      description: description.trim(),
      category: category,
      brand: brand.trim(),
      price: price,
      stock: stock,
      image: image.trim(),
      specifications: specs.split(',').map(s => s.trim()).filter(s => s.length > 0)
    };

    onUpdateProduct(updatedProduct);
    setEditingProduct(null);
    resetFields();
  };

  const handleQuickRestock = (product: Product, amount: number) => {
    onUpdateProduct({
      ...product,
      stock: product.stock + amount
    });
  };

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Search and control utilities bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 border border-slate-200/80 rounded-2xl shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search inventory description / tag name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-cyan-500 focus:outline-none text-xs"
          />
        </div>

        <button
          onClick={() => {
            resetFields();
            setEditingProduct(null);
            setShowAddForm(!showAddForm);
          }}
          className="w-full sm:w-auto px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold transition hover:bg-slate-800 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Product SKU
        </button>
      </div>

      {/* Edit and Add overlapping Form controls */}
      {(showAddForm || editingProduct) && (
        <form
          onSubmit={editingProduct ? handleSaveEditProduct : handleCreateProduct}
          className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-4 max-w-xl mx-auto"
        >
          <div className="flex justify-between items-center pb-2 border-b border-slate-200">
            <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 font-mono tracking-wider">
              {editingProduct ? '📝 EDITING REGISTERED GADGET DATA' : '📂 NEW PRODUCT SEED SETUP'}
            </h4>
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setEditingProduct(null);
              }}
              className="text-slate-400 hover:text-slate-600 font-bold text-xs"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Hardware ID/SKU</label>
              <input
                type="text"
                placeholder="e.g. lap-003 or auto"
                disabled={!!editingProduct}
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:ring-1 focus:ring-cyan-500/20 focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Product Title</label>
              <input
                type="text"
                placeholder="e.g. HP EliteBook or Samsung..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:ring-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Category Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-600 font-medium"
              >
                <option value="laptops">Laptops</option>
                <option value="desktops">Desktops</option>
                <option value="printers">Printers</option>
                <option value="toners">Ink & Toners</option>
                <option value="accessories">IT Accessories</option>
                <option value="mobiles">Mobile Devices</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Brand Name / Vendor</label>
              <input
                type="text"
                placeholder="e.g. HP, Samsung, Dell, APC"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-600 font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Retail Price (NGN)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-mono font-semibold"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Initial Stock levels</label>
              <input
                type="number"
                value={stock}
                onChange={(e) => setStock(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Image URL Address</label>
            <input
              type="text"
              placeholder="Provide fully certified direct image url placeholder"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Specifications (Separated by Commas)</label>
            <input
              type="text"
              placeholder="e.g. Intel i7, 16GB DDR5, 1TB NVMe, Windows Pro"
              value={specs}
              onChange={(e) => setSpecs(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Product Description</label>
            <textarea
              rows={2}
              placeholder="Write customer facing store sales pitch details"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition"
          >
            {editingProduct ? 'Apply & Update Inventory' : 'Add New Hardware to Storefront'}
          </button>
        </form>
      )}

      {/* Main dynamic stock tracking records list */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 font-mono text-[10px] text-slate-500 uppercase border-b border-slate-150 h-10">
                <th className="px-4 font-bold">Gadget Reference</th>
                <th className="px-4 font-bold">Category</th>
                <th className="px-4 font-bold">Stock levels</th>
                <th className="px-4 font-bold">Pricing Tag</th>
                <th className="px-4 font-bold">Quick Restock Adjustment</th>
                <th className="px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150-dot">
              {filteredProducts.map((p) => {
                const isLow = p.stock <= 5;
                const isOut = p.stock <= 0;

                return (
                  <tr key={p.id} className="hover:bg-slate-50/50 h-12">
                    <td className="px-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-9 h-9 object-cover rounded-lg border border-slate-200"
                        />
                        <div>
                          <p className="font-semibold text-slate-900">{p.name}</p>
                          <p className="text-[10px] tracking-wide text-indigo-600 font-bold uppercase font-mono">{p.brand} / {p.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 capitalize text-slate-600 font-medium">
                      {p.category}
                    </td>
                    <td className="px-4">
                      <div className="space-y-1">
                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full font-bold text-[9px] font-mono ${
                          isOut
                            ? 'bg-red-50 text-red-700 border border-red-150'
                            : isLow
                            ? 'bg-amber-50 text-amber-700 border border-amber-150'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-150'
                        }`}>
                          <span className={`w-1 h-1 rounded-full ${
                            isOut ? 'bg-red-500 animate-ping' : isLow ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'
                          }`} />
                          {isOut ? 'OUT OF STOCK' : isLow ? `LOW: ${p.stock}` : `STABLE: ${p.stock}`}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 font-mono font-bold text-slate-800 text-sm">
                      {formatNaira(p.price)}
                    </td>
                    <td className="px-4">
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleQuickRestock(p, 5)}
                          className="px-1.5 py-1 bg-slate-100 hover:bg-slate-200 rounded text-[10px] font-bold text-slate-700 transition"
                        >
                          +5
                        </button>
                        <button
                          onClick={() => handleQuickRestock(p, 10)}
                          className="px-1.5 py-1 bg-slate-100 hover:bg-slate-200 rounded text-[10px] font-bold text-slate-700 transition"
                        >
                          +10
                        </button>
                        <button
                          onClick={() => handleQuickRestock(p, 50)}
                          className="px-1.5 py-1 bg-slate-100 hover:bg-slate-200 rounded text-[10px] font-bold text-slate-700 transition"
                        >
                          +50
                        </button>
                      </div>
                    </td>
                    <td className="px-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleEditProductSetup(p)}
                          className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-800"
                          title="Edit Details"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Confirm removing product ${p.name} from listing catalog?`)) {
                              onDeleteProduct(p.id);
                            }
                          }}
                          className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-red-600 animate-none"
                          title="Delete SKU"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
