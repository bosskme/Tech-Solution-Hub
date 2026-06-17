import React, { useState } from 'react';
import { Search, MapPin, Calendar, Clock, ShoppingBag, Eye, Phone, ChevronRight } from 'lucide-react';
import { Order, OrderStatus } from '../types';
import InvoiceViewer from './InvoiceViewer';

interface OrderTrackerProps {
  orders: Order[];
}

export default function OrderTracker({ orders }: OrderTrackerProps) {
  const [trackSearchId, setTrackSearchId] = useState('');
  const [activeTrackingOrder, setActiveTrackingOrder] = useState<Order | null>(null);
  const [showInvoiceDocket, setShowInvoiceDocket] = useState(false);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanId = trackSearchId.trim().toUpperCase();
    const found = orders.find(o => o.id.toUpperCase() === cleanId || o.invoiceNumber.toUpperCase() === cleanId);
    if (found) {
      setActiveTrackingOrder(found);
      setShowInvoiceDocket(false);
    } else {
      alert('Order ID or Invoice Number not found in system logs. Try checking standard tags like "ORD-9842" or search from history.');
    }
  };

  const handleSelectOrderFromHistory = (order: Order) => {
    setActiveTrackingOrder(order);
    setShowInvoiceDocket(false);
  };

  const statusSteps: { status: OrderStatus; label: string; icon: string; description: string }[] = [
    {
      status: 'pending',
      label: 'Order Confirmed',
      icon: '📦',
      description: 'Your purchase has been recorded and inventory verified.'
    },
    {
      status: 'preparing',
      label: 'Hub Packaging',
      icon: '⚙️',
      description: 'Your items are being tested, securely packaged, and invoiced.'
    },
    {
      status: 'dispatched',
      label: 'Dispatched for Delivery',
      icon: '🚚',
      description: 'Dispatched with our transit partner. Ready for delivery.'
    },
    {
      status: 'delivered',
      label: 'Hardware Delivered',
      icon: '✅',
      description: 'Item successfully delivered and inspected. Thank you!'
    }
  ];

  // Check if a step is past, current, or future
  const getStepStatus = (order: Order, stepIndex: number) => {
    const orderStatuses: OrderStatus[] = ['pending', 'preparing', 'dispatched', 'delivered'];
    const currentStatusIndex = orderStatuses.indexOf(order.status);

    if (stepIndex <= currentStatusIndex) {
      return 'completed';
    }
    return 'pending_step';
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
      {/* Search Header box */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm max-w-xl mx-auto space-y-4">
        <div className="text-center space-y-1">
          <h3 className="font-bold text-slate-900 text-base sm:text-lg">Real-Time Dispatch Tracking</h3>
          <p className="text-slate-500 text-xs leading-relaxed">
            Input your **Order ID** or **Invoice Number** to trace transit timelines and dispatch metadata instantly.
          </p>
        </div>

        <form onSubmit={handleTrackSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="e.g. ORD-9842 or INV-2026-001"
              value={trackSearchId}
              onChange={(e) => setTrackSearchId(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/15 focus:outline-none text-xs sm:text-sm font-mono tracking-wider font-semibold uppercase bg-slate-50/50"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs sm:text-sm transition shadow-sm cursor-pointer"
          >
            Track Status
          </button>
        </form>
      </div>

      {activeTrackingOrder ? (
        // ACTIVE TRACKING DETAIL CARD
        <div className="space-y-6 max-w-3xl mx-auto">
          {showInvoiceDocket ? (
            <InvoiceViewer order={activeTrackingOrder} onClose={() => setShowInvoiceDocket(false)} />
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-6">
              {/* Header Status metadata */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-cyan-600 bg-cyan-50 border border-cyan-100 px-2.5 py-0.5 rounded-full font-bold font-mono">
                    ORDER TRACKING PORTAL
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-1.5">
                    Order Ref: <span className="font-mono text-indigo-650">{activeTrackingOrder.id}</span>
                  </h4>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowInvoiceDocket(true)}
                    className="px-3 py-1.5 bg-slate-900 text-white rounded-xl text-xs font-bold transition hover:bg-slate-800 shadow"
                  >
                    📄 View Official Receipt
                  </button>
                  <button
                    onClick={() => setActiveTrackingOrder(null)}
                    className="px-3 py-1.5 border border-slate-200 text-slate-600 rounded-xl text-xs font-bold transition hover:bg-slate-50"
                  >
                    Close Tracker
                  </button>
                </div>
              </div>

              {/* Grid timeline overview info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs font-mono text-slate-500">
                <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <Calendar className="w-4 h-4 text-cyan-500" />
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Date of Purchase</p>
                    <p className="text-slate-800 font-bold font-sans">
                      {new Date(activeTrackingOrder.createdAt).toLocaleDateString('en-NG', { dateStyle: 'medium' })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <MapPin className="w-4 h-4 text-cyan-500" />
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Customer Route</p>
                    <p className="text-slate-800 truncate max-w-[160px] font-bold font-sans">{activeTrackingOrder.customer.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <ShoppingBag className="w-4 h-4 text-cyan-500" />
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Total Order Value</p>
                    <p className="text-slate-800 font-bold font-sans">{formatNaira(activeTrackingOrder.total)}</p>
                  </div>
                </div>
              </div>

              {/* TIMELINE STEPPER LAYOUT */}
              <div className="border border-slate-150 p-5 rounded-2xl bg-slate-50/40 space-y-6">
                <h5 className="font-extrabold text-[11px] font-mono tracking-wider text-slate-850 uppercase mb-4">
                  📍 Transit Timeline progress Tracker
                </h5>

                <div className="relative pl-6 space-y-8 border-l border-slate-200">
                  {statusSteps.map((step, idx) => {
                    const stepStatus = getStepStatus(activeTrackingOrder, idx);
                    // attempt to extract matching historic timeline record Note
                    const timelineRecord = activeTrackingOrder.timeline.find(t => t.status === step.status);

                    return (
                      <div key={idx} className="relative">
                        {/* Stepper node circle indicator */}
                        <div className={`absolute -left-[35px] top-0.5 w-6.5 h-6.5 rounded-full flex items-center justify-center border font-mono text-[11px] shadow-sm font-bold ${
                          stepStatus === 'completed'
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-emerald-600 scale-105'
                            : 'bg-white text-slate-400 border-slate-200'
                        }`}>
                          {stepStatus === 'completed' ? '✔' : idx + 1}
                        </div>

                        {/* Text values */}
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm">{step.icon}</span>
                            <h6 className={`font-bold text-xs sm:text-sm ${stepStatus === 'completed' ? 'text-slate-900 font-extrabold' : 'text-slate-400'}`}>
                              {step.label}
                            </h6>
                            {timelineRecord && (
                              <span className="text-[9px] font-mono font-semibold text-slate-400 ml-auto flex items-center gap-1 bg-white border border-slate-200 px-1.5 py-0.5 rounded">
                                <Clock className="w-3 h-3 text-cyan-500" /> {new Date(timelineRecord.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            )}
                          </div>
                          <p className="text-slate-500 text-xs leading-relaxed max-w-xl">
                            {timelineRecord ? timelineRecord.note : step.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Items in Tracking report */}
              <div className="border border-slate-150 rounded-2xl p-4 text-xs font-mono">
                <span className="text-[10px] font-extrabold text-slate-400 tracking-wider uppercase block mb-3">Itemized checklist in order</span>
                <div className="space-y-2 divide-y divide-slate-100">
                  {activeTrackingOrder.items.map((item, i) => (
                    <div key={i} className="flex justify-between items-center text-slate-700 h-8 pt-2 first:pt-0">
                      <span className="font-semibold text-slate-900">{item.productName}</span>
                      <span className="text-slate-500">Qty: {item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Customer WhatsApp Delivery Dispatch helpline direct */}
              <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5 text-emerald-850">
                  <p className="font-bold">📱 Quick Dispatch Assistance via WhatsApp</p>
                  <p className="text-[11px] leading-relaxed text-emerald-700">Need to redirect dispatch? Chat directly with the fulfillment agent on WhatsApp.</p>
                </div>
                <a
                  href={`https://wa.me/2348091112233?text=${encodeURIComponent(`Hello Tech Solution Hub, I am checking the dispatch status of my order ${activeTrackingOrder.id}. Please assist!`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition shrink-0 flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 fill-current" /> Contact Dispatcher
                </a>
              </div>
            </div>
          )}
        </div>
      ) : (
        // DOCKET HISTORY OF PAST ORDERS FOR TESTING DEMO
        <div className="max-w-3xl mx-auto space-y-4">
          <h4 className="font-extrabold text-slate-800 text-[11px] font-mono tracking-wider uppercase">Order History Logs</h4>

          {orders.length === 0 ? (
            <div className="text-center py-12 rounded-2xl bg-white border border-slate-200 text-slate-500 text-xs">
              No orders have been recorded yet. Launch the checkout and pay via payment gateway to populate logs here!
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 font-mono text-[10px] text-slate-500 uppercase h-10 border-b border-slate-150">
                      <th className="px-4 font-bold">Order Reference</th>
                      <th className="px-4 font-bold">Invoiced Customer</th>
                      <th className="px-4 font-bold">Receipt Value</th>
                      <th className="px-4 font-bold">Status Badge</th>
                      <th className="px-4 font-bold text-center">Fulfillment Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-slate-50/50 h-12">
                        <td className="px-4">
                          <p className="font-mono font-bold text-indigo-650">{ord.id}</p>
                          <p className="text-[10px] text-slate-400 font-mono">{ord.invoiceNumber}</p>
                        </td>
                        <td className="px-4 font-semibold text-slate-900">
                          {ord.customer.name}
                        </td>
                        <td className="px-4 font-mono font-bold text-slate-700">
                          {formatNaira(ord.total)}
                        </td>
                        <td className="px-4">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            ord.status === 'delivered'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                              : ord.status === 'dispatched'
                              ? 'bg-blue-50 text-blue-700 border border-blue-100'
                              : ord.status === 'preparing'
                              ? 'bg-amber-50 text-amber-700 border border-amber-100'
                              : 'bg-slate-55 text-slate-705'
                          }`}>
                            <span className={`w-1 h-1 rounded-full ${
                              ord.status === 'delivered'
                                ? 'bg-emerald-500'
                                : ord.status === 'dispatched'
                                ? 'bg-blue-500'
                                : ord.status === 'preparing'
                                ? 'bg-amber-500'
                                : 'bg-slate-405'
                            }`} />
                            {ord.status}
                          </span>
                        </td>
                        <td className="px-4 text-center">
                          <button
                            onClick={() => handleSelectOrderFromHistory(ord)}
                            className="px-2.5 py-1 bg-slate-900 text-white rounded-lg text-xs font-bold transition hover:bg-slate-800 flex items-center gap-1 mx-auto"
                          >
                            <Eye className="w-3 h-3" /> Track Order
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
