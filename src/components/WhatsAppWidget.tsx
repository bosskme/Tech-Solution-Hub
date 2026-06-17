import React, { useState } from 'react';
import { MessageCircle, X, Send, HelpCircle, PhoneCall, Sparkles } from 'lucide-react';

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  // Tech Solution Hub standard WhatsApp credentials
  const WHATSAPP_PHONE_NUMBER = '2348091112233'; // Nigeria local business line placeholder

  const faqTemplates = [
    {
      title: '💻 Inquire About Hardware Stock',
      message: 'Hello Tech Solution Hub! I am looking for stock updates on HP business laptops, original APC UPS, and LaserJet toners. Are these available for immediate dispatch?'
    },
    {
      title: '🖨️ Drucker / Printer Troubleshooting',
      message: 'Hello Support! I am setting up our new LaserJet printer purchased from customer view and need assistance with toner configuration.'
    },
    {
      title: '📦 Quick Delivery Update',
      message: 'Hi there! I would like to check the delivery routing of my past invoice order. Please verify if peter has left the warehouse.'
    }
  ];

  const handleLaunchWhatsApp = (text: string) => {
    const formattedUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(formattedUrl, '_blank');
  };

  const handleSendCustomInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMsg.trim()) return;
    handleLaunchWhatsApp(`[Inquiry from Storefront]: ${customMsg}`);
    setCustomMsg('');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 print:hidden font-sans">
      {/* Floating Toggle button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="p-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl transition hover:scale-110 flex items-center justify-center border border-emerald-500 animate-bounce cursor-pointer group"
          title="Open Live Chat support"
        >
          <MessageCircle className="w-6.5 h-6.5 fill-current" />
          <span className="absolute right-12 bg-slate-900 border border-slate-800 text-white font-mono text-[9px] px-2 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
            💚 WhatsApp Dispatch Hub
          </span>
        </button>
      )}

      {/* Styled Chat window */}
      {isOpen && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-80 max-w-[calc(100vw-2rem)] overflow-hidden flex flex-col animate-in fade-in-50 slide-in-from-bottom-5">
          {/* Support Header */}
          <div className="px-4 py-3 bg-emerald-600 text-white flex items-center justify-between border-b border-emerald-700">
            <div className="flex items-center space-x-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-200" />
              </span>
              <div>
                <h4 className="font-bold text-xs sm:text-sm">Tech Solution Support</h4>
                <p className="text-[10px] text-emerald-100 font-mono">Fulfillment Agent Available</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-emerald-700 text-emerald-105"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Quick FAQ Select options */}
          <div className="p-4 flex-1 space-y-3 bg-slate-50/55 text-xs text-slate-500 max-h-72 overflow-y-auto">
            <p className="font-semibold text-slate-700">Select an inquiry catalog template:</p>
            <div className="space-y-2">
              {faqTemplates.map((faq, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleLaunchWhatsApp(faq.message)}
                  className="w-full text-left p-2.5 rounded-lg border border-slate-200 bg-white hover:border-emerald-500 hover:bg-emerald-50/30 text-slate-700 font-medium transition text-[11px] leading-relaxed block shadow-sm border-dashed"
                >
                  {faq.title}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Inquiry entry */}
          <form onSubmit={handleSendCustomInquiry} className="p-3 border-t border-slate-150 flex gap-1.5 bg-white">
            <input
              type="text"
              placeholder="Inquire about any tech specifications..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
            />
            <button
              type="submit"
              className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition shadow flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Business compliance credits */}
          <div className="bg-slate-50 py-1.5 text-center text-[9px] text-slate-400 border-t border-slate-100 font-mono">
            💚 WhatsApp Dispatch Hub: techsolutionhub.com.ng
          </div>
        </div>
      )}
    </div>
  );
}
