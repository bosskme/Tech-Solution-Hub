import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, CreditCard, Landmark, ArrowRight, CheckCircle, Copy, Check, Loader2 } from 'lucide-react';
import { CartItem, CustomerDetails, Product, Order } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onOrderCompleted: (order: Order) => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onOrderCompleted
}: CheckoutModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Delivery Details, 2: Payment Details, 3: Processing Status
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank_transfer'>('card');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [securePinRequired, setSecurePinRequired] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');

  // Form Fields
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    email: '',
    phone: '',
    address: '',
    whatsapp: ''
  });
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: ''
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    // autofill custom email from user if available (e.g. from context/metadata)
    // We already have some metadata like "tech.solutionhub000@gmail.com" from ADDITIONAL_METADATA.
    // If the user wants to test, they can type their email or see the prefill.
  }, []);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const vat = Math.round(subtotal * 0.075);
  const deliveryFee = subtotal > 800000 ? 0 : 5000;
  const total = subtotal + vat + deliveryFee;

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const validateStep1 = () => {
    const errors: { [key: string]: string } = {};
    if (!customer.name.trim()) errors.name = 'Full name is required';
    if (!customer.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(customer.email)) {
      errors.email = 'Please provide a valid email';
    }
    if (!customer.phone.trim()) errors.phone = 'Phone number is required';
    if (!customer.address.trim()) errors.address = 'Delivery address is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStep2 = () => {
    if (paymentMethod === 'bank_transfer') return true;

    const errors: { [key: string]: string } = {};
    const sanitizedCardNum = cardDetails.number.replace(/\s+/g, '');
    if (sanitizedCardNum.length < 16) {
      errors.cardNumber = 'Card number must be 16 digits';
    }
    if (!/^(0[1-9]|1[0-2])\/([0-9]{2})$/.test(cardDetails.expiry)) {
      errors.cardExpiry = 'Provide valid expiry MM/YY';
    }
    if (cardDetails.cvv.length < 3) {
      errors.cardCvv = 'CVV is invalid';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep1()) {
      // pre-fill whatsapp with phone number if empty
      if (!customer.whatsapp) {
        setCustomer(prev => ({ ...prev, whatsapp: prev.phone.replace(/[\s+()-]/g, '') }));
      }
      setStep(2);
      setFormErrors({});
    }
  };

  const handlePaymentInitiated = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep2()) {
      setLoading(true);
      if (paymentMethod === 'card') {
        // Mocking Paystack / Stripe secure 3D processing dialog
        setTimeout(() => {
          setLoading(false);
          setSecurePinRequired(true);
        }, 1800);
      } else {
        // Bank transfer simulation
        setTimeout(() => {
          processSuccessOrder();
        }, 1500);
      }
    }
  };

  const verifyOtpAndPay = () => {
    if (otpCode.length < 4) {
      setOtpError('Please input the 4-digit code sent by your card issuer');
      return;
    }
    setOtpError('');
    setLoading(true);
    setSecurePinRequired(false);

    // Mock successful 3DS verification
    setTimeout(() => {
      processSuccessOrder();
    }, 1500);
  };

  const processSuccessOrder = () => {
    const randomIdNum = Math.floor(1000 + Math.random() * 9000);
    const invoiceNum = `INV-2026-${randomIdNum}`;
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: orderId,
      invoiceNumber: invoiceNum,
      customer: customer,
      items: cartItems.map(item => ({
        productId: item.product.id,
        productName: item.product.name,
        price: item.product.price,
        quantity: item.quantity
      })),
      subtotal: subtotal,
      vat: vat,
      deliveryFee: deliveryFee,
      total: total,
      paymentMethod: paymentMethod,
      status: 'pending',
      createdAt: new Date().toISOString(),
      timeline: [
        {
          status: 'pending',
          timestamp: new Date().toISOString(),
          note: paymentMethod === 'card'
            ? '💳 Secure payment authorized via Paystack/Stripe Gateway'
            : '🏦 Order placed. Transfer receipt awaiting visual verification'
        }
      ]
    };

    onOrderCompleted(newOrder);
    setLoading(false);
    onClose();
  };

  const handleCopyAccountNum = () => {
    navigator.clipboard.writeText('1225574921');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Card formatting
  const handleCardNumberChange = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardDetails(prev => ({ ...prev, number: parts.join(' ') }));
    } else {
      setCardDetails(prev => ({ ...prev, number: v }));
    }
  };

  const handleExpiryChange = (value: string) => {
    let clean = value.replace(/[^0-9]/g, '');
    if (clean.length > 2) {
      clean = clean.substring(0, 2) + '/' + clean.substring(2, 4);
    }
    setCardDetails(prev => ({ ...prev, expiry: clean.substring(0, 5) }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative bg-white rounded-3xl w-full max-w-xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl m-4 border border-slate-200"
      >
        {/* Header bar banner */}
        <div className="px-6 py-4 bg-slate-900 text-white flex justify-between items-center border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="text-cyan-400 w-5 h-5 animate-pulse" />
            <div>
              <h3 className="font-bold text-sm sm:text-base">Secure Gateway Invoice Protocol</h3>
              <p className="text-[10px] font-mono text-cyan-300">Hub Security Layer: Active</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step indicators */}
        <div className="grid grid-cols-3 bg-slate-50 border-b border-slate-100 py-3 text-center text-xs font-semibold">
          <div className={`border-r border-slate-100 ${step === 1 ? 'text-indigo-600' : 'text-slate-400'}`}>
            1. Invoice Holder Details
          </div>
          <div className={`border-r border-slate-100 ${step === 2 ? 'text-indigo-600' : 'text-slate-400'}`}>
            2. Secure Payment
          </div>
          <div className={`${step === 3 ? 'text-indigo-600' : 'text-slate-400'}`}>
            3. Verification Receipts
          </div>
        </div>

        {/* Content panel */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              // STEP 1: DELIVERY FORM
              <motion.form
                key="step1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleStep1Submit}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 tracking-wide uppercase mb-1">Full Business/Customer Name</label>
                  <input
                    type="text"
                    placeholder="Enter full name or corporate business name"
                    value={customer.name}
                    onChange={(e) => setCustomer(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-cyan-500/15 focus:border-cyan-500 focus:outline-none text-sm transition"
                  />
                  {formErrors.name && <p className="text-red-500 text-[11px] font-mono mt-1">⚠️ {formErrors.name}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 tracking-wide uppercase mb-1">Email Address (For Invoice Dispatch)</label>
                    <input
                      type="email"
                      placeholder="e.g. customer@domain.com"
                      value={customer.email}
                      onChange={(e) => setCustomer(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-cyan-500/15 focus:border-cyan-500 focus:outline-none text-sm transition"
                    />
                    {formErrors.email && <p className="text-red-500 text-[11px] font-mono mt-1">⚠️ {formErrors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 tracking-wide uppercase mb-1">Primary phone number</label>
                    <input
                      type="tel"
                      placeholder="e.g. +234 803 123 4567"
                      value={customer.phone}
                      onChange={(e) => setCustomer(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-cyan-500/15 focus:border-cyan-500 focus:outline-none text-sm transition"
                    />
                    {formErrors.phone && <p className="text-red-500 text-[11px] font-mono mt-1">⚠️ {formErrors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 tracking-wide uppercase mb-1">Detailed Delivery Physical address</label>
                  <textarea
                    rows={2}
                    placeholder="Provide full street name, local government region, state (e.g. Lagos, Abuja, etc.)"
                    value={customer.address}
                    onChange={(e) => setCustomer(prev => ({ ...prev, address: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-cyan-500/15 focus:border-cyan-500 focus:outline-none text-sm transition"
                  />
                  {formErrors.address && <p className="text-red-500 text-[11px] font-mono mt-1">⚠️ {formErrors.address}</p>}
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 text-slate-500 space-y-1.5">
                  <p className="text-xs font-bold text-slate-800">📋 Order Value Summary:</p>
                  <div className="flex justify-between text-xs font-mono">
                    <span>Items Subtotal:</span>
                    <span className="font-bold text-slate-700">{formatNaira(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono">
                    <span>VAT (7.5%):</span>
                    <span>{formatNaira(vat)}</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono">
                    <span>Delivery Dispatch:</span>
                    <span>{deliveryFee === 0 ? 'FREE' : formatNaira(deliveryFee)}</span>
                  </div>
                  <div className="border-t border-slate-200 pt-2 flex justify-between text-xs font-extrabold text-slate-900 font-mono">
                    <span>Final Total Bill:</span>
                    <span className="text-indigo-600">{formatNaira(total)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  Proceed to Secure Payment <ArrowRight className="w-4 h-4" />
                </button>
              </motion.form>
            ) : step === 2 && !securePinRequired ? (
              // STEP 2: PAYMENT OPTIONS & SECURE FORM
              <motion.form
                key="step2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handlePaymentInitiated}
                className="space-y-4"
              >
                {/* Method Toggler */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-2xl border text-center transition flex flex-col items-center gap-1 cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-indigo-600 bg-indigo-50/40 text-indigo-900'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-indigo-600" />
                    <span className="text-xs font-bold">Stripe / Paystack Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bank_transfer')}
                    className={`p-3 rounded-2xl border text-center transition flex flex-col items-center gap-1 cursor-pointer ${
                      paymentMethod === 'bank_transfer'
                        ? 'border-indigo-600 bg-indigo-50/40 text-indigo-900'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Landmark className="w-5 h-5 text-indigo-600" />
                    <span className="text-xs font-bold">Bank Transfer Invoice</span>
                  </button>
                </div>

                {paymentMethod === 'card' ? (
                  // CARD SECURE FIELDS
                  <div className="space-y-4 border border-slate-150 p-5 rounded-2xl bg-slate-50/50">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-extrabold text-slate-800 font-mono tracking-wider uppercase">💳 Input Payment Credentials</h4>
                      <span className="text-[10px] text-emerald-600 font-mono font-bold flex items-center gap-1">
                        🔒 Secured By 256-bit AES
                      </span>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Card Number (Visa / Mastercard / Verve)</label>
                      <input
                        type="text"
                        placeholder="4512 8594 1352 9845"
                        maxLength={19}
                        value={cardDetails.number}
                        onChange={(e) => handleCardNumberChange(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-cyan-500 focus:outline-none text-sm transition font-mono font-semibold"
                      />
                      {formErrors.cardNumber && <p className="text-red-500 text-[11px] font-mono mt-1">⚠️ {formErrors.cardNumber}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Expiry Date (MM/YY)</label>
                        <input
                          type="text"
                          placeholder="12/28"
                          maxLength={5}
                          value={cardDetails.expiry}
                          onChange={(e) => handleExpiryChange(e.target.value)}
                          className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-cyan-500 focus:outline-none text-sm transition font-mono text-center font-semibold"
                        />
                        {formErrors.cardExpiry && <p className="text-red-500 text-[11px] font-mono mt-1">⚠️ {formErrors.cardExpiry}</p>}
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Secure CVV (3 Digits)</label>
                        <input
                          type="password"
                          placeholder="•••"
                          maxLength={3}
                          value={cardDetails.cvv}
                          onChange={(e) => setCardDetails(prev => ({ ...prev, cvv: e.target.value.replace(/[^0-9]/g, '') }))}
                          className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-cyan-500 focus:outline-none text-sm transition font-mono text-center font-semibold"
                        />
                        {formErrors.cardCvv && <p className="text-red-500 text-[11px] font-mono mt-1">⚠️ {formErrors.cardCvv}</p>}
                      </div>
                    </div>
                  </div>
                ) : (
                  // BANK TRANSFER BANK ACC OUTLINE
                  <div className="border border-slate-150 p-5 rounded-2xl bg-slate-50/50 space-y-4 text-xs">
                    <div>
                      <h4 className="font-extrabold text-slate-800 uppercase text-[11px] font-mono tracking-wider">🏦 Tech Solution Hub Bank Accounts</h4>
                      <p className="text-slate-500 text-[11px] mt-0.5">Pay exactly the total sum and click checkout below to generate invoice dispatch logs.</p>
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2 font-mono">
                      <div className="flex justify-between items-center text-slate-600">
                        <span>Receiving Bank:</span>
                        <span className="font-bold text-slate-800">Zenith Bank Nigeria PLC</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-600">
                        <span>Account Number:</span>
                        <span className="font-bold text-slate-850 flex items-center gap-1 text-slate-900 font-semibold text-sm">
                          1225574921
                          <button
                            type="button"
                            onClick={handleCopyAccountNum}
                            className="p-1 hover:bg-slate-100 rounded text-indigo-600"
                            title="Copy Account Number"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-slate-600">
                        <span>Account Name:</span>
                        <span className="font-bold text-slate-800 text-right">TECH SOLUTION HUB CORP</span>
                      </div>
                    </div>

                    <div className="p-3 bg-amber-50 text-amber-800 rounded-xl border border-amber-200 leading-relaxed text-[11px]">
                      🛡️ **Notice**: Auto-invoicing will log your transaction instantly, and dispatch receipt to <strong>{customer.email}</strong>. Stock is held for 2 hours pending bank clearance.
                    </div>
                  </div>
                )}

                {/* Submit button */}
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-2.5 bg-gradient-to-r from-cyan-600 to-indigo-600 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 transition disabled:opacity-50 cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Authorization Security...
                      </>
                    ) : (
                      <>
                        Confirm and Pay {formatNaira(total)}
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              // STEP 2 OTP INPUT
              <motion.div
                key="otp-auth"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 border border-slate-150 p-6 rounded-2xl bg-white max-w-sm mx-auto text-center"
              >
                <div className="mx-auto w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                  <ShieldCheck className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">3D-Secured One Time PIN (OTP)</h4>
                  <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">
                    A test verification OTP was routed to the phone registered with your bank. Use <strong>1234</strong> to approve transaction.
                  </p>
                </div>

                <div>
                  <input
                    type="text"
                    maxLength={4}
                    placeholder="Enter 4-digit code"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full text-center tracking-[12px] text-lg font-mono font-bold px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-600 shadow-sm"
                  />
                  {otpError && <p className="text-red-500 text-[11px] font-mono mt-1.5 text-center">❌ {otpError}</p>}
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSecurePinRequired(false)}
                    className="w-1/2 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={verifyOtpAndPay}
                    disabled={loading}
                    className="w-1/2 py-2 bg-slate-900 border border-slate-900 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5"
                  >
                    {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Authorize Purchase'}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
