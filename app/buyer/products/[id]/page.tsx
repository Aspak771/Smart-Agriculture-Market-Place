'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  Star,
  CheckCircle2,
  Heart,
  Plus,
  Minus,
  ShoppingCart,
  Truck,
  ShieldCheck,
  MapPin,
  Calendar,
  Leaf,
  MessageSquare,
  ArrowRight,
  ChevronRight,
  Package,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';
import { INITIAL_REVIEWS } from '@/lib/data/marketplaceSeedData';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params?.id as string;

  const { products, addToCart, toggleWishlist, isWishlisted } = useMarketplace();

  const product = products.find((p) => p.id === productId) || products[0];
  const wishlisted = isWishlisted(product.id);

  // States
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isBulkOrder, setIsBulkOrder] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  // Bulk order minimum threshold
  const bulkThreshold = product.minBulkQty || 50;
  const bulkDiscount = product.bulkDiscountPct || 10;

  const effectiveQty = isBulkOrder ? Math.max(quantity, bulkThreshold) : quantity;
  const unitPrice = isBulkOrder
    ? Math.round(product.price * (1 - bulkDiscount / 100))
    : product.price;
  const totalPrice = unitPrice * effectiveQty;

  const handleAddToCart = () => {
    addToCart(product, effectiveQty);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, effectiveQty);
    router.push('/buyer/cart');
  };

  // Related products from same category or farmer
  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Link href="/buyer" className="hover:text-emerald-700">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          href={`/buyer/search?category=${encodeURIComponent(product.category)}`}
          className="hover:text-emerald-700"
        >
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 font-bold truncate max-w-[200px]">{product.name}</span>
      </div>

      {/* Main Product Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left: Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-4/3 rounded-3xl overflow-hidden bg-slate-100 border border-slate-200 shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-300"
            />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
              <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-mono font-bold">
                Quality Grade {product.qualityGrade}
              </span>
              {product.isOrganic && (
                <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm">
                  <Leaf className="w-3.5 h-3.5" />
                  <span>100% Organic Certified</span>
                </span>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={() => toggleWishlist(product.id)}
              className="absolute top-4 right-4 p-3 rounded-full bg-white/90 backdrop-blur-md text-slate-600 hover:text-rose-600 shadow-lg transition-colors"
              title="Save to Wishlist"
            >
              <Heart
                className={`w-5 h-5 ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`}
              />
            </button>

            {/* Freshness banner */}
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-xl text-xs text-emerald-800 font-bold shadow-sm">
              {product.freshnessScore}% Farm Freshness Score
            </div>
          </div>

          {/* Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all ${
                    selectedImageIndex === idx
                      ? 'border-emerald-600 ring-2 ring-emerald-600/30'
                      : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details & Purchase Actions */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-700 uppercase tracking-wider mb-1.5">
              <span>{product.category}</span>
              <span>•</span>
              <span>Direct Harvest</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
              {product.name}
            </h1>

            {/* Price section */}
            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-3xl font-black text-slate-900">₹{unitPrice}</span>
              <span className="text-sm font-semibold text-slate-500 font-mono">
                /{product.unit}
              </span>
              {isBulkOrder && (
                <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full font-mono">
                  {bulkDiscount}% Bulk Discount Applied
                </span>
              )}
            </div>

            {/* Harvest & Delivery Metas */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-4 text-xs text-slate-600">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-slate-400 block text-[10px] uppercase font-mono">Harvested</span>
                <span className="font-bold text-slate-800">{product.harvestDate}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-slate-400 block text-[10px] uppercase font-mono">Stock Available</span>
                <span className="font-bold text-emerald-700">
                  {product.availableQty} {product.unit}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 col-span-2 sm:col-span-1">
                <span className="text-slate-400 block text-[10px] uppercase font-mono">Delivery</span>
                <span className="font-bold text-slate-800">{product.deliveryEstimateDays}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <h3 className="text-xs font-bold text-slate-900 uppercase font-mono">Crop Description</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Bulk Order Toggle Card */}
          <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                <Package className="w-4 h-4 text-emerald-700" />
                <span>Bulk / Commercial Procurement</span>
              </div>
              <p className="text-[11px] text-emerald-700">
                Orders over {bulkThreshold} {product.unit} receive {bulkDiscount}% farm-gate discount.
              </p>
            </div>
            <button
              onClick={() => {
                const next = !isBulkOrder;
                setIsBulkOrder(next);
                if (next && quantity < bulkThreshold) {
                  setQuantity(bulkThreshold);
                }
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                isBulkOrder
                  ? 'bg-emerald-700 text-white'
                  : 'bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              {isBulkOrder ? 'Bulk Mode On' : 'Order Bulk'}
            </button>
          </div>

          {/* Quantity Selector & Calculation */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 uppercase font-mono">
                Select Quantity ({product.unit})
              </span>
              <span className="text-xs font-mono font-bold text-slate-500">
                Item Total: <span className="text-slate-900 text-sm font-black">₹{totalPrice}</span>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-2xl border border-slate-200 bg-white p-1">
                <button
                  onClick={() =>
                    setQuantity((prev) =>
                      isBulkOrder ? Math.max(bulkThreshold, prev - 5) : Math.max(1, prev - 1)
                    )
                  }
                  className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 font-mono font-black text-sm text-slate-900">
                  {effectiveQty} {product.unit}
                </span>
                <button
                  onClick={() =>
                    setQuantity((prev) =>
                      isBulkOrder ? prev + 5 : Math.min(product.availableQty, prev + 1)
                    )
                  }
                  className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Quick Add presets */}
              <div className="flex items-center gap-1 text-xs">
                {[2, 5, 10, 25].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => {
                      setIsBulkOrder(false);
                      setQuantity(preset);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl font-bold font-mono border transition-colors ${
                      quantity === preset && !isBulkOrder
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    {preset}kg
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons: Add to Cart & Buy Now */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleAddToCart}
              className="py-3.5 px-4 rounded-2xl border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Cart</span>
            </button>

            <button
              onClick={handleBuyNow}
              className="py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.01]"
            >
              <span>Buy Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {addedToast && (
            <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Added {effectiveQty} {product.unit} to your cart successfully!</span>
            </div>
          )}

          {/* Farmer Profile Card & Direct Chat */}
          <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl overflow-hidden bg-slate-200 border-2 border-emerald-500 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.farmerPhoto || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'}
                    alt={product.farmerName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-extrabold text-sm text-slate-900">{product.farmerName}</h4>
                    {product.isVerifiedFarmer && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                  </div>
                  <div className="text-xs text-slate-500 font-medium">{product.farmName}</div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-emerald-600" />
                    <span>
                      {product.farmerLocation.village}, {product.farmerLocation.district}, {product.farmerLocation.state}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center gap-1 text-xs text-amber-600 font-bold justify-end">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span>{product.farmerRating}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">
                  {product.reviewsCount} reviews
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">Have questions about harvest time or bulk delivery?</span>
              <Link
                href={`/buyer/chat?farmerId=${product.farmerId}&product=${encodeURIComponent(product.name)}`}
                className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Contact Farmer</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <div className="pt-6 border-t border-slate-200 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">
              Customer Reviews & Ratings
            </h2>
            <p className="text-xs text-slate-500">Verified buyer testimonials for this producer.</p>
          </div>

          <Link
            href="/buyer/reviews"
            className="text-xs font-bold text-emerald-700 hover:underline"
          >
            Write a Review
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {INITIAL_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-2"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-xs text-slate-900">{rev.buyerName}</div>
                  <div className="text-[10px] text-slate-400">{rev.buyerLocation} • {rev.createdAt}</div>
                </div>
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
              {rev.verifiedPurchase && (
                <div className="text-[10px] text-emerald-700 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Verified Farm Purchase</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Related Products Carousel */}
      <div className="pt-6 border-t border-slate-200 space-y-4">
        <h2 className="text-xl font-black text-slate-900 tracking-tight">
          Related Crops & Produce
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {related.map((p) => (
            <Link
              key={p.id}
              href={`/buyer/products/${p.id}`}
              className="p-3 rounded-2xl bg-white border border-slate-200 hover:border-emerald-600 transition-all flex items-center gap-3 group shadow-xs hover:shadow-md"
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] text-emerald-700 font-mono font-semibold">{p.category}</span>
                <h4 className="font-bold text-xs text-slate-900 truncate group-hover:text-emerald-700">
                  {p.name}
                </h4>
                <div className="text-xs font-black text-slate-900 mt-0.5">
                  ₹{p.price}/{p.unit}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
