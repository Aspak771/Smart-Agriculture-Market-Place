'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Heart,
  ShoppingCart,
  Trash2,
  ArrowRight,
  Star,
  CheckCircle2,
  Package,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function BuyerWishlistPage() {
  const router = useRouter();
  const { wishlist, products, addToCart, toggleWishlist } = useMarketplace();

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleBuyNow = (prod: typeof products[0]) => {
    addToCart(prod, 1);
    router.push('/buyer/cart');
  };

  if (savedProducts.length === 0) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
          <Heart className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">Your Wishlist is Empty</h2>
          <p className="text-xs text-slate-500">
            Save crops you like while browsing to keep track of seasonal availability and prices.
          </p>
        </div>
        <Link
          href="/buyer"
          className="inline-block px-5 py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-xl"
        >
          Browse Fresh Harvests
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Saved Wishlist ({savedProducts.length})
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Monitor current market prices and fresh availability from your favorite farmers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {savedProducts.map((prod) => (
          <div
            key={prod.id}
            className="p-4 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-emerald-500 transition-colors"
          >
            <div className="space-y-3">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover" />

                <button
                  onClick={() => toggleWishlist(prod.id)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-rose-600 shadow-sm hover:bg-rose-50 transition-colors"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="absolute bottom-2 left-2 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-mono px-2 py-0.5 rounded">
                  {prod.availableQty > 0 ? `${prod.availableQty} ${prod.unit} In Stock` : 'Out of Stock'}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase">
                  {prod.category}
                </span>
                <Link href={`/buyer/products/${prod.id}`}>
                  <h3 className="font-extrabold text-sm text-slate-900 hover:text-emerald-700 transition-colors line-clamp-1">
                    {prod.name}
                  </h3>
                </Link>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Grown by <span className="font-semibold">{prod.farmerName}</span> ({prod.farmerLocation.district})
                </p>
                <div className="text-base font-black text-slate-900 mt-2 font-mono">
                  ₹{prod.price}
                  <span className="text-xs text-slate-400 font-normal">/{prod.unit}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
              <button
                onClick={() => addToCart(prod, 1)}
                className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-emerald-50 text-emerald-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={() => handleBuyNow(prod)}
                className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors"
              >
                <span>Buy Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
