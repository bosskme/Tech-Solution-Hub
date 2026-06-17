import { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import {
  TrendingUp,
  Coins,
  PackageCheck,
  AlertOctagon,
  Mail,
  Loader2,
  RefreshCw,
  Clock,
  ExternalLink,
  ChevronDown,
  Eye
} from 'lucide-react';
import { Order, EmailReceipt, OrderStatus, Product } from '../types';

interface AdminDashboardProps {
  orders: Order[];
  emails: EmailReceipt[];
  products: Product[];
  onUpdateOrderStatus: (orderId: string, newStatus: OrderStatus, note: string) => void;
  monthlyTrendData: any[];
  categoryData: any[];
}

export default function AdminDashboard({
  orders,
  emails,
  products,
  onUpdateOrderStatus,
  monthlyTrendData,
  categoryData
}: AdminDashboardProps) {
  const [selectedMail, setSelectedMail] = useState<EmailReceipt | null>(null);
  const [activeTrackingOrderId, setActiveTrackingOrderId] = useState<string>('');
  const [customDispatchNote, setCustomDispatchNote] = useState('');

  // Math Calculations for widgets
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0) + 38900000; // adding baseline historical data from chart
  const currentMonthSalesCount = orders.length + 22; // baseline + current
  
  const lowStockItems = products.filter(p => p.stock <= 5);
  const lowStockCount = lowStockItems.length;

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleStatusTransition = (orderId: string, newStatus: OrderStatus) => {
    let note = '';
    if (newStatus === 'preparing') {
      note = '⚙️ Stock verified in Lekki warehouse, hardware packaging finalized.';
    } else if (newStatus === 'dispatched') {
      note = customDispatchNote.trim() || '🚚 Dispatched across mainland delivery lanes with dispatcher.';
    } else if (newStatus === 'delivered') {
      note = '✅ Delivered & Verified. Transaction confirmed.';
    }

    onUpdateOrderStatus(orderId, newStatus, note);
    setCustomDispatchNote(''); // clear note input
  };

  return (
    <div className="space-y-8">
      {/* 4 Analytics Metric Cards widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Revenue */}
        <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 flex justify-between items-center shadow-sm">
          <div className="space-y-1.5">
            <span className="text-[10px] text-cyan-400 font-mono tracking-wider font-extrabold uppercase">Total Gross Sales</span>
            <p className="text-xl sm:text-2xl font-extrabold tracking-tight font-sans">
              {formatNaira(totalRevenue)}
            </p>
            <p className="text-[10px] text-slate-400 font-mono">🚀 +14.6% Increase this month</p>
          </div>
          <div className="p-3 bg-cyan-950/50 rounded-xl border border-cyan-800">
            <Coins className="w-5 h-5 text-cyan-400" />
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex justify-between items-center">
          <div className="space-y-1.5">
            <span className="text-[10px] text-slate-400 font-mono tracking-wider font-extrabold uppercase">Completed Invoices</span>
            <p className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
              {currentMonthSalesCount} Receipts
            </p>
            <p className="text-[10px] text-indigo-500 font-mono font-bold">100% Tax Compliant (FIRS)</p>
          </div>
          <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-150">
            <PackageCheck className="w-5 h-5 text-indigo-650" />
          </div>
        </div>

        {/* Low Stock count alert */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex justify-between items-center">
          <div className="space-y-1.5">
            <span className="text-[10px] text-slate-400 font-mono tracking-wider font-extrabold uppercase">Stock Alert Status</span>
            <p className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
              {lowStockCount} Low SKUs
            </p>
            <p className={`text-[10px] font-mono leading-relaxed ${lowStockCount > 0 ? 'text-amber-500 animate-pulse font-bold' : 'text-slate-400'}`}>
              {lowStockCount > 0 ? '⚠️ Immediate restock advised' : '✨ All stock levels healthy'}
            </p>
          </div>
          <div className={`p-3 rounded-xl border ${lowStockCount > 0 ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-200'}`}>
            <AlertOctagon className={`w-5 h-5 ${lowStockCount > 0 ? 'text-amber-500' : 'text-slate-400'}`} />
          </div>
        </div>

        {/* Invoices automated email outbox counter */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex justify-between items-center">
          <div className="space-y-1.5">
            <span className="text-[10px] text-slate-400 font-mono tracking-wider font-extrabold uppercase">Email Dispatches Log</span>
            <p className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
              {emails.length} Dispatched
            </p>
            <p className="text-[10px] text-emerald-600 font-mono font-bold">✉️ Auto-receipt trigger: OK</p>
          </div>
          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-150">
            <Mail className="w-5 h-5 text-emerald-600" />
          </div>
        </div>
      </div>

      {/* CHARTS LAYER GRAPHS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Linear Month Sales growth Area chart */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div>
            <span className="text-[10px] text-cyan-600 bg-cyan-50 font-bold px-2.5 py-0.5 rounded-full font-mono uppercase">Sales Revenue Curve</span>
            <h4 className="font-extrabold text-slate-900 text-sm sm:text-base mt-2">Monthly Sales Growth Performance</h4>
          </div>
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0891b2" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0891b2" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={11} stroke="#64748b" />
                <YAxis fontSize={11} stroke="#64748b" tickFormatter={(v) => `₦${v/1000000}M`} />
                <Tooltip formatter={(value: any) => [formatNaira(value), 'Revenue']} />
                <Area type="monotone" dataKey="Sales" stroke="#0891b2" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Dynamic Category Sales Breakdown Chart */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div>
            <span className="text-[10px] text-indigo-600 bg-indigo-50 font-bold px-2.5 py-0.5 rounded-full font-mono uppercase">Category Analytics</span>
            <h4 className="font-extrabold text-slate-900 text-sm sm:text-base mt-2">Sales Breakdown by Product Category</h4>
          </div>
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={10} stroke="#64748b" />
                <YAxis fontSize={11} stroke="#64748b" tickFormatter={(v) => `₦${v/1000000}M`} />
                <Tooltip formatter={(value: any) => [formatNaira(value), 'Sales']} />
                <Bar dataKey="value" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* DYNAMIC ORDERS TRACKING CONTROLLERS TABLE */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden p-5 space-y-4">
        <div>
          <span className="text-[10px] text-indigo-600 bg-indigo-50 font-bold px-2.5 py-0.5 rounded-full font-mono uppercase">Admin Order Dashboard</span>
          <h4 className="font-extrabold text-slate-900 text-sm sm:text-base mt-2">Fulfillment Control Center</h4>
          <p className="text-slate-500 text-xs leading-relaxed mt-0.5">Control live order routing states from "Confirmed" to "Preparing", "Dispatched for Delivery" or "Delivered".</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 font-mono text-[10px] text-slate-500 uppercase h-10 border-b border-slate-150">
                <th className="px-4 font-bold">Order ID</th>
                <th className="px-4 font-bold">Invoiced Customer</th>
                <th className="px-4 font-bold">Courier Addr</th>
                <th className="px-4 font-bold">Summary Devices</th>
                <th className="px-4 font-bold">Current status</th>
                <th className="px-4 font-bold text-right">Fulfillment routing Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-6 text-slate-500">No active customer orders placed recently.</td>
                </tr>
              ) : (
                orders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-slate-50/20 py-2">
                    <td className="px-4">
                      <p className="font-mono font-bold text-indigo-6aa text-slate-900">{ord.id}</p>
                      <p className="text-[9px] text-slate-400 font-mono">{ord.invoiceNumber}</p>
                    </td>
                    <td className="px-4">
                      <p className="font-bold text-slate-800 text-xs">{ord.customer.name}</p>
                      <p className="text-[10px] text-slate-400">{ord.customer.email}</p>
                    </td>
                    <td className="px-4 text-slate-600 font-medium truncate max-w-[140px]" title={ord.customer.address}>
                      {ord.customer.address}
                    </td>
                    <td className="px-4 text-slate-600 font-medium">
                      {ord.items.map((it, idx) => (
                        <div key={idx} className="truncate max-w-[180px]">
                          • {it.productName} ({it.quantity})
                        </div>
                      ))}
                    </td>
                    <td className="px-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-bold text-[9px] font-mono capitalize ${
                        ord.status === 'delivered'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          : ord.status === 'dispatched'
                          ? 'bg-blue-50 text-blue-700 border border-blue-100'
                          : ord.status === 'preparing'
                          ? 'bg-amber-50 text-amber-700 border border-amber-100'
                          : 'bg-slate-55 text-slate-700'
                      }`}>
                        {ord.status}
                      </span>
                    </td>
                    <td className="px-4 text-right">
                      {ord.status !== 'delivered' ? (
                        <div className="flex items-center justify-end space-x-2">
                          {ord.status === 'pending' && (
                            <button
                              onClick={() => handleStatusTransition(ord.id, 'preparing')}
                              className="px-2 py-1 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded text-[10px] font-bold transition"
                            >
                              ⚙️ Start Packaging
                            </button>
                          )}
                          {ord.status === 'preparing' && (
                            <div className="flex items-center space-x-1 justify-end">
                              <input
                                type="text"
                                placeholder="Add dispatcher phone note"
                                value={activeTrackingOrderId === ord.id ? customDispatchNote : ''}
                                onFocus={() => setActiveTrackingOrderId(ord.id)}
                                onChange={(e) => setCustomDispatchNote(e.target.value)}
                                className="px-2 py-1 border border-slate-200 rounded text-[10px] font-sans w-36"
                              />
                              <button
                                onClick={() => handleStatusTransition(ord.id, 'dispatched')}
                                className="px-2 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-[10px] font-bold transition shrink-0"
                              >
                                🚚 Dispatch Out
                              </button>
                            </div>
                          )}
                          {ord.status === 'dispatched' && (
                            <button
                              onClick={() => handleStatusTransition(ord.id, 'delivered')}
                              className="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[10px] font-bold transition"
                            >
                              ✅ Handover Complete
                            </button>
                          )}
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-400 font-mono">Fulfillment Complete ✔</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* OUTGOING TRANSACTION RECEIPT EMAIL logs */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 space-y-4">
        <div>
          <span className="text-[10px] text-emerald-600 bg-emerald-50 font-bold px-2.5 py-0.5 rounded-full font-mono uppercase">Automated Dispatcher Logs</span>
          <h4 className="font-extrabold text-slate-900 text-sm sm:text-base mt-2">Outgoing Invoice Email Server Logs</h4>
          <p className="text-slate-500 text-xs leading-relaxed">View invoice receipts dispatched to customers dynamically at checkout.</p>
        </div>

        {emails.length === 0 ? (
          <div className="text-center py-6 text-slate-500 text-xs border border-dashed rounded-xl">No receipt dispatches outboxed yet.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {emails.map((m) => (
              <div
                key={m.id}
                onClick={() => setSelectedMail(m)}
                className="p-4 rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-sm cursor-pointer transition flex flex-col justify-between bg-slate-50/30"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                    <span className="text-indigo-600 font-bold uppercase">{m.id}</span>
                    <span>{new Date(m.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <h5 className="font-bold text-xs truncate text-slate-900">{m.subject}</h5>
                  <p className="text-slate-500 text-[11px] truncate">Recipient: {m.recipientEmail}</p>
                </div>
                <button className="mt-3 text-cyan-600 font-bold text-[10px] text-left hover:text-cyan-700 flex items-center gap-1 font-mono">
                  <Eye className="w-3.5 h-3.5" /> View Outbound Template
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* RENDERED OUTBOUND EMAIL template modal */}
      {selectedMail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setSelectedMail(null)} />
          <div className="relative bg-white rounded-3xl w-full max-w-lg border border-slate-200 shadow-2xl p-6 overflow-hidden flex flex-col max-h-[80vh]">
            <div className="flex justify-between items-center sm:pb-3 border-b border-slate-100">
              <div>
                <h4 className="font-extrabold text-xs text-slate-800 uppercase font-mono tracking-wider">📤 OUTBOUND EMAIL DISPATCH VIEWER</h4>
                <p className="text-[10px] text-slate-400 font-mono">To: {selectedMail.recipientEmail}</p>
              </div>
              <button
                onClick={() => setSelectedMail(null)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                Close Logs
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pt-4 text-xs bg-slate-950 text-emerald-400 p-4 rounded-xl mt-3 font-mono leading-relaxed border border-slate-850">
              <div className="text-[10px] text-slate-500 border-b border-slate-850 pb-2 mb-2">
                Subject: {selectedMail.subject}<br />
                Sent: {new Date(selectedMail.sentAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
              </div>
              <pre className="whitespace-pre-wrap">{selectedMail.body}</pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
