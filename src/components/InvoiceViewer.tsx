import { Printer, Share2, ClipboardCheck, ArrowLeft, MessageCircle } from 'lucide-react';
import { Order } from '../types';

interface InvoiceViewerProps {
  order: Order;
  onClose?: () => void;
}

export default function InvoiceViewer({ order, onClose }: InvoiceViewerProps) {
  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handlePrint = () => {
    window.print();
  };

  // Generate WhatsApp message for billing/delivery assistance
  const getWhatsAppHelpLink = () => {
    const text = `Hello Tech Solution Hub! I placed an order with ID: *${order.id}* and Invoice Number: *${order.invoiceNumber}*. Please check my order status for ${order.customer.name}. Thank you!`;
    return `https://wa.me/2348091112233?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 max-w-2xl mx-auto space-y-6 print:p-0 print:border-none print:shadow-none">
      {/* Top action utilities - hidden when printing */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 print:hidden">
        {onClose ? (
          <button
            onClick={onClose}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" /> Back to History
          </button>
        ) : (
          <span className="text-xs font-mono font-bold text-slate-400">📄 OFFICIAL INVOICE DOCKET</span>
        )}

        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrint}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" /> Print Invoice
          </button>
          <a
            href={getWhatsAppHelpLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-md shadow-emerald-600/10"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-current" /> WhatsApp Invoice Support
          </a>
        </div>
      </div>

      {/* Invoice Document Card Canvas */}
      <div className="space-y-6">
        {/* Document Header Logo & Ref details */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b-2 border-slate-100 pb-6">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-slate-950 tracking-tight flex items-center gap-2">
              <span className="p-1.5 bg-slate-900 rounded-lg text-white">💻</span> Tech Solution Hub
            </h2>
            <p className="text-[10px] text-slate-500 font-mono leading-relaxed">
              techsolutionhub.com.ng<br />
              Plot 14, Admiralty Way, Lekki Phase 1, Lagos State, Nigeria<br />
              Email: tech.solutionhub000@gmail.com | Tel: +234 809 111 2233
            </p>
          </div>

          <div className="text-left sm:text-right font-mono space-y-1">
            <h3 className="text-base font-extrabold text-indigo-650">SALES RECEIPT</h3>
            <div className="text-xs text-slate-600 space-y-0.5">
              <p>Invoice No: <span className="font-bold text-slate-800">{order.invoiceNumber}</span></p>
              <p>Order Reference: <span className="font-bold text-slate-800">{order.id}</span></p>
              <p>Date: <span className="text-slate-700">{new Date(order.createdAt).toLocaleDateString('en-NG', { dateStyle: 'medium' })}</span></p>
              <p>Payment Mode: <span className="font-bold uppercase text-indigo-600">{order.paymentMethod.replace('_', ' ')}</span></p>
            </div>
          </div>
        </div>

        {/* Billing and Shipping client coordinates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-2xl border border-slate-150">
          <div>
            <span className="text-[10px] font-extrabold text-slate-400 font-mono tracking-wider uppercase">Invoiced Customer</span>
            <div className="mt-1.5 text-xs text-slate-700 space-y-0.5">
              <h4 className="font-bold text-slate-900">{order.customer.name}</h4>
              <p>{order.customer.email}</p>
              <p>{order.customer.phone}</p>
              {order.customer.whatsapp && <p className="text-emerald-600 font-medium">WhatsApp: {order.customer.whatsapp}</p>}
            </div>
          </div>

          <div>
            <span className="text-[10px] font-extrabold text-slate-400 font-mono tracking-wider uppercase">Delivery Destination</span>
            <div className="mt-1.5 text-xs text-slate-700">
              <p className="font-medium whitespace-pre-wrap">{order.customer.address}</p>
              <p className="font-mono text-[10px] text-indigo-600 mt-2">📦 Delivery status: <span className="font-bold capitalize">{order.status}</span></p>
            </div>
          </div>
        </div>

        {/* Structured itemized table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-250 text-slate-400 font-mono">
                <th className="py-2.5 font-bold uppercase">Item Description</th>
                <th className="py-2.5 font-bold uppercase text-center w-16">Qty</th>
                <th className="py-2.5 font-bold uppercase text-right w-28">Unit Cost</th>
                <th className="py-2.5 font-bold uppercase text-right w-28">Total Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {order.items.map((item, i) => (
                <tr key={i} className="text-slate-700 font-medium h-10">
                  <td className="py-2.5 font-semibold text-slate-900">{item.productName}</td>
                  <td className="py-2.5 text-center font-mono font-bold text-slate-800">{item.quantity}</td>
                  <td className="py-2.5 text-right font-mono">{formatNaira(item.price)}</td>
                  <td className="py-2.5 text-right font-mono">{formatNaira(item.price * item.quantity)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Financial calculation rows summary */}
        <div className="border-t border-slate-200/80 pt-4 flex justify-end font-mono">
          <div className="w-64 space-y-1.5 text-xs text-slate-500">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="text-slate-800 font-medium">{formatNaira(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>VAT (7.5%):</span>
              <span className="text-slate-800 font-medium">{formatNaira(order.vat)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery / Courier:</span>
              <span className="text-slate-800 font-medium">
                {order.deliveryFee === 0 ? 'FREE' : formatNaira(order.deliveryFee)}
              </span>
            </div>
            <div className="border-t border-slate-250 pt-2 flex justify-between text-sm text-slate-900 font-extrabold bg-slate-50/50 p-2 rounded-lg">
              <span>Paid In Full:</span>
              <span className="text-indigo-600">{formatNaira(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Nigerian Tax Clearance footnote & Banking coordinates */}
        <div className="border-t border-slate-100 pt-6 text-center text-[10px] text-slate-400 font-mono space-y-1">
          <p>📜 Electronic tax-compliant receipt authorized for VAT filing under FIRS Federal guidelines.</p>
          <p>For service support or hardware installation questions, reach our Lekki office or click "WhatsApp Support" above.</p>
          <div className="pt-2 text-indigo-400 font-semibold uppercase tracking-wider text-[9px]">
            Thank you for shopping with Tech Solution Hub!
          </div>
        </div>
      </div>
    </div>
  );
}
