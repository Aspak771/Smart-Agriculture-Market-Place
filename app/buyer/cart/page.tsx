'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Tag,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Bookmark,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function BuyerCartPage() {
  const router = useRouter();
  const {
    cart,
    updateCartQty,
    removeFromCart,
    toggleWishlist,
    cartTotal,
    cartItemsCount,
  } = useMarketplace();

  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');
  const [promoError, setPromoError] = useState('');

  const deliveryFee = cartTotal > 500 || cartTotal === 0 ? 0 : 40;
  const tax = 0; // Fresh unprocessed agricultural produce has 0% GST in India
  const finalTotal = Math.max(0, cartTotal + deliveryFee - discount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoMessage('');
    setPromoError('');

    const clean = promoCode.trim().toUpperCase();
    if (clean === 'KISANFIRST') {
      const disc = Math.min(50, Math.round(cartTotal * 0.1));
      setDiscount(disc);
      setPromoMessage(`Promo KISANFIRST applied! You saved ₹${disc}.`);
    } else if (clean === 'ORGANIC10') {
      const disc = Math.round(cartTotal * 0.1);
      setDiscount(disc);
      setPromoMessage(`Promo ORGANIC10 applied! You saved ₹${disc}.`);
    } else {
      setPromoError('Invalid promo code. Try "KISANFIRST" or "ORGANIC10".');
    }
  };

  const handleSaveForLater = (productId: string) => {
    toggleWishlist(productId);
    removeFromCart(productId);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-5">
        <div className="w-20 h-20 rounded-3xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Your Cart is Empty</h2>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            You haven&apos;t added any fresh farm harvest items to your cart yet.
          </p>
        </div>
        <Link
          href="/buyer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-lg shadow-emerald-600/20 transition-all hover:scale-105"
        >
          <span>Explore Fresh Produce</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Shopping Cart ({cartItemsCount} {cartItemsCount === 1 ? 'item' : 'items'})
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Review your fresh harvest selections before checkout.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => {
            const itemTotal = item.product.price * item.quantity;

            return (
              <div
                key={item.productId}
                className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/60">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-emerald-700 font-bold uppercase tracking-wider">
                      {item.product.category}
                    </span>
                    <Link href={`/buyer/products/${item.productId}`}>
                      <h3 className="font-extrabold text-sm sm:text-base text-slate-900 hover:text-emerald-700 transition-colors">
                        {item.product.name}
                      </h3>
                    </Link>
                    <p className="text-[11px] text-slate-500">
                      Grower: <span className="font-semibold text-slate-700">{item.product.farmerName}</span> ({item.product.farmerLocation.district})
                    </p>
                    <div className="text-xs font-black text-slate-900 mt-1">
                      ₹{item.product.price}
                      <span className="text-[10px] text-slate-500 font-normal">/{item.product.unit}</span>
                    </div>
                  </div>
                </div>

                {/* Controls & Total */}
                <div className="w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  <div className="text-right">
                    <div className="text-base font-black text-slate-900">₹{itemTotal}</div>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {item.quantity} × ₹{item.product.price}
                    </span>
                  </div>

                  {/* Quantity adjustment */}
                  <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5">
                    <button
                      onClick={() => updateCartQty(item.productId, -1)}
                      className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-white transition-colors"
                      title="Decrease"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 font-mono font-bold text-xs text-slate-900">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateCartQty(item.productId, 1)}
                      className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-white transition-colors"
                      title="Increase"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Actions: Save for later & Remove */}
                  <div className="flex items-center gap-2 text-xs">
                    <button
                      onClick={() => handleSaveForLater(item.productId)}
                      className="text-slate-400 hover:text-emerald-700 flex items-center gap-1 text-[11px] font-semibold"
                      title="Save for Later"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Save</span>
                    </button>
                    <span className="text-slate-300">•</span>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="text-slate-400 hover:text-rose-600 flex items-center gap-1 text-[11px] font-semibold"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Order Summary & Checkout */}
        <div className="space-y-4">
          {/* Promo Code Input */}
          <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase font-mono">
              <Tag className="w-4 h-4 text-emerald-600" />
              <span>Have a Promo Code?</span>
            </div>

            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Try KISANFIRST"
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono uppercase focus:outline-none focus:border-emerald-600"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors"
              >
                Apply
              </button>
            </form>

            {promoMessage && (
              <div className="text-xs text-emerald-700 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{promoMessage}</span>
              </div>
            )}
            {promoError && (
              <div className="text-xs text-rose-600 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{promoError}</span>
              </div>
            )}
          </div>

          {/* Cart Breakdown */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-extrabold text-base text-slate-900">Order Bill Summary</h3>

            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Produce Subtotal</span>
                <span className="font-bold text-slate-900 font-mono">₹{cartTotal}</span>
              </div>

              <div className="flex justify-between">
                <span>AgriLogistics Delivery Fee</span>
                {deliveryFee === 0 ? (
                  <span className="text-emerald-700 font-bold font-mono">FREE (Over ₹500)</span>
                ) : (
                  <span className="font-bold text-slate-900 font-mono">₹{deliveryFee}</span>
                )}
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Promo Code Discount</span>
                  <span className="font-mono font-bold">-₹{discount}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-500">
                <span>Government Mandi Cess / Tax</span>
                <span className="font-mono">₹0 (Exempt)</span>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                <span className="text-sm font-black text-slate-900">Final Amount</span>
                <span className="text-xl font-black text-emerald-800 font-mono">
                  ₹{finalTotal}
                </span>
              </div>
            </div>

            <button
              onClick={() => router.push(`/buyer/checkout?discount=${discount}`)}
              className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Safe & Secure Farmer Direct Settlement</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
