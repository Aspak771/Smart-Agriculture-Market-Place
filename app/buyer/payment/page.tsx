'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Loader2,
  Smartphone,
  CreditCard,
  Building,
  Banknote,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';
import { PaymentMethodType } from '@/lib/types/marketplace';

function BuyerPaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const addrId = searchParams.get('addrId') || 'addr-1';
  const method = (searchParams.get('method') || 'standard') as 'standard' | 'express' | 'pickup';
  const payType = (searchParams.get('payType') || 'UPI') as PaymentMethodType;
  const disc = Number(searchParams.get('disc') || '0');

  const { cart, savedAddresses, placeOrder } = useMarketplace();

  // Payment simulated lifecycle states: 'INITIAL' | 'PROCESSING' | 'SUCCESS' | 'FAILED'
  const [paymentState, setPaymentState] = useState<'INITIAL' | 'PROCESSING' | 'SUCCESS' | 'FAILED'>('INITIAL');
  const [createdOrderId, setCreatedOrderId] = useState<string | null>(null);

  // Selected address object
  const selectedAddr = savedAddresses.find((a) => a.id === addrId) || savedAddresses[0];

  // UPI App state
  const [selectedUpiApp, setSelectedUpiApp] = useState('GPay');
  const [upiVpa, setUpiVpa] = useState('user@okhdfcbank');

  // Trigger sandbox processing
  const initiatePayment = (shouldFail = false) => {
    setPaymentState('PROCESSING');

    setTimeout(() => {
      if (shouldFail) {
        setPaymentState('FAILED');
      } else {
        // Create the real order in state
        const order = placeOrder({
          address: selectedAddr,
          methodId: method,
          paymentMethod: payType,
          discount: disc,
        });
        setCreatedOrderId(order.id);
        setPaymentState('SUCCESS');
      }
    }, 2200);
  };

  return (
    <div className="max-w-lg mx-auto py-6 sm:py-12 space-y-6">
      {/* Sandbox Notice Banner */}
      <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Sandbox Simulation Mode:</strong> No real bank charges will occur.
          </span>
        </div>
        <span className="font-mono text-[10px] bg-amber-200/80 px-2 py-0.5 rounded font-bold">
          TEST GATEWAY
        </span>
      </div>

      {/* STATE 1: INITIAL READY TO PAY */}
      {paymentState === 'INITIAL' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xl space-y-6 animate-in fade-in">
          <div className="text-center space-y-1">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto mb-2">
              <Lock className="w-6 h-6 stroke-[2.5]" />
            </div>
            <h1 className="text-xl font-black text-slate-900">Secure Payment Checkout</h1>
            <p className="text-xs text-slate-500">Method: {payType} • 256-bit TLS Encrypted</p>
          </div>

          {/* UPI Sandbox UI */}
          {payType === 'UPI' && (
            <div className="space-y-4">
              <label className="block text-xs font-bold text-slate-700 uppercase font-mono">
                Select UPI App / Handler
              </label>
              <div className="grid grid-cols-4 gap-2 text-xs">
                {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map((app) => (
                  <button
                    key={app}
                    onClick={() => setSelectedUpiApp(app)}
                    className={`p-2.5 rounded-xl border text-center font-bold font-mono transition-colors ${
                      selectedUpiApp === app
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-600'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {app}
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase font-mono mb-1">
                  Virtual Payment Address (VPA)
                </label>
                <input
                  type="text"
                  value={upiVpa}
                  onChange={(e) => setUpiVpa(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-mono focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>
          )}

          {/* Card Sandbox UI */}
          {payType === 'CARD' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-1">
                  Card Number
                </label>
                <input
                  type="text"
                  defaultValue="4532 •••• •••• 8912"
                  disabled
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-mono bg-slate-50 text-slate-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-1">
                    Expiry
                  </label>
                  <input
                    type="text"
                    defaultValue="08/29"
                    disabled
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-mono bg-slate-50 text-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-1">
                    CVV
                  </label>
                  <input
                    type="password"
                    defaultValue="•••"
                    disabled
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-mono bg-slate-50 text-slate-700"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Pay Actions */}
          <div className="space-y-3 pt-2">
            <button
              onClick={() => initiatePayment(false)}
              className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
            >
              <span>Authorize & Complete Payment</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Simulated Failure Testing Button */}
            <button
              onClick={() => initiatePayment(true)}
              className="w-full py-2 text-[11px] font-mono text-slate-400 hover:text-rose-600 transition-colors"
            >
              [Dev Tool: Test Simulated Payment Failure]
            </button>
          </div>
        </div>
      )}

      {/* STATE 2: PROCESSING ANIMATION */}
      {paymentState === 'PROCESSING' && (
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 shadow-xl text-center space-y-5 animate-in fade-in">
          <div className="relative mx-auto w-16 h-16 flex items-center justify-center">
            <Loader2 className="w-16 h-16 text-emerald-600 animate-spin" />
            <ShieldCheck className="w-7 h-7 text-emerald-700 absolute" />
          </div>

          <div className="space-y-1">
            <h2 className="text-xl font-black text-slate-900">Processing Payment...</h2>
            <p className="text-xs text-slate-500">
              Communicating with Indian banking gateway & allocating crop harvest. Please do not refresh.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 text-[11px] font-mono text-slate-500 max-w-xs mx-auto">
            TLS Handshake Verified • Acquiring Lock
          </div>
        </div>
      )}

      {/* STATE 3: PAYMENT SUCCESS */}
      {paymentState === 'SUCCESS' && (
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xl text-center space-y-6 animate-in zoom-in-95">
          <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
              TRANSACTION ID: TXN-{Date.now().toString().slice(-8)}
            </span>
            <h2 className="text-2xl font-black text-slate-900 mt-2">Payment Completed!</h2>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Your payment has been successfully recorded. Local farmers have received immediate dispatch alerts.
            </p>
          </div>

          <button
            onClick={() =>
              router.push(`/buyer/orders/${createdOrderId || 'ord-101'}/confirmation`)
            }
            className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
          >
            <span>View Order Confirmation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* STATE 4: PAYMENT FAILED & RETRY */}
      {paymentState === 'FAILED' && (
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-rose-200 shadow-xl text-center space-y-6 animate-in zoom-in-95">
          <div className="w-16 h-16 rounded-3xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto shadow-md">
            <AlertTriangle className="w-10 h-10 stroke-[2.5]" />
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase bg-rose-50 text-rose-800 px-2.5 py-0.5 rounded-full font-bold">
              ERR_CODE: BANK_AUTH_DECLINED
            </span>
            <h2 className="text-2xl font-black text-slate-900 mt-2">Payment Declined</h2>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              The banking provider could not authorize this transaction. No funds were debited from your account.
            </p>
          </div>

          <button
            onClick={() => setPaymentState('INITIAL')}
            className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-md flex items-center justify-center gap-2 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retry Payment</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default function BuyerPaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-md mx-auto py-16 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-emerald-600 border-t-transparent animate-spin" />
        </div>
      }
    >
      <BuyerPaymentContent />
    </Suspense>
  );
}
