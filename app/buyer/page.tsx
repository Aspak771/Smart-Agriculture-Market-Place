'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Sparkles,
  MapPin,
  Star,
  CheckCircle2,
  Plus,
  Heart,
  ChevronRight,
  ShieldCheck,
  Truck,
  Leaf,
  ArrowUpRight,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';
import { ProductCategory } from '@/lib/types/marketplace';

const CATEGORIES: { name: ProductCategory; icon: string; image: string }[] = [
  {
    name: 'Vegetables',
    icon: '🥕',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Fruits',
    icon: '🥭',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Grains',
    icon: '🌾',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Pulses',
    icon: '🌱',
    image: 'https://images.unsplash.com/photo-1585994192701-f1a505c817ea?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Spices',
    icon: '🌶️',
    image: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Dairy',
    icon: '🥛',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Seeds',
    icon: '🌻',
    image: 'https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Fertilizers',
    icon: '🌿',
    image: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Farming Tools',
    icon: '🚜',
    image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Organic Products',
    icon: '🍃',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80',
  },
];

const NEARBY_FARMERS = [
  {
    id: 'farmer-ramesh-01',
    name: 'Ramesh Patel',
    farm: 'Patel Organic Bio-Farms',
    location: 'Mandya, Karnataka',
    distance: '42 km away',
    rating: 4.9,
    reviews: 84,
    crops: ['Tomatoes', 'Carrots', 'Potatoes', 'Bananas'],
    verified: true,
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'farmer-suresh-02',
    name: 'Suresh Patil',
    farm: 'Sahyadri Agro Fields',
    location: 'Nashik, Maharashtra',
    distance: 'Express Transit',
    rating: 4.8,
    reviews: 120,
    crops: ['Red Onions', 'Sharbati Wheat', 'Alphonso Mangoes'],
    verified: true,
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'farmer-ananya-05',
    name: 'Ananya Sharma',
    farm: 'Highland Bio Orchards',
    location: 'Wayanad, Kerala',
    distance: 'Hill Produce',
    rating: 4.9,
    reviews: 62,
    crops: ['Black Pepper', 'Cardamom', 'Robusta Coffee'],
    verified: true,
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
];

export default function BuyerHomePage() {
  const { products, addToCart, toggleWishlist, isWishlisted, user, currentLocation } =
    useMarketplace();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Filtered lists
  const recommended = products.slice(0, 4);
  const freshToday = products.filter((p) => p.harvestDate.toLowerCase().includes('today') || p.freshnessScore > 96);
  const popularNearYou = products.filter((p) => p.soldQty > 100);

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* 1. Header Greeting & Location */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/60 font-mono">
              DIRECT CONSUMER MARKET
            </span>
            <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
              <MapPin className="w-3 h-3 text-emerald-600" />
              Serving {currentLocation}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 tracking-tight">
            Fresh From Farm Gate
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            100% verified harvests sourced directly with zero middleman commissions.
          </p>
        </div>

        {/* Quick Search Shortcut */}
        <Link
          href="/buyer/search"
          className="sm:w-80 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs text-slate-500 hover:border-emerald-600 transition-all shadow-xs group"
        >
          <Search className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
          <span className="truncate">Search crops, farmers or mandis...</span>
        </Link>
      </div>

      {/* 2. Hero Promotion Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white p-6 sm:p-8 shadow-xl">
        <div className="relative z-10 max-w-lg space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-700/60 text-emerald-200 text-xs font-mono font-bold tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            HARVEST SEASON SPECIAL
          </div>
          <h2 className="text-xl sm:text-3xl font-black tracking-tight leading-tight">
            Fair Prices for Farmers. Superior Freshness for You.
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
            Use code <span className="font-mono font-bold bg-white/20 px-1.5 py-0.5 rounded text-white">KISANFIRST</span> to get ₹30 off your first delivery and support regenerative Indian agriculture.
          </p>
          <div className="pt-2 flex items-center gap-3">
            <Link
              href="/buyer/search?organic=true"
              className="px-4 py-2 rounded-xl bg-white text-emerald-950 font-extrabold text-xs shadow-md hover:bg-emerald-50 transition-colors"
            >
              Shop Organic Certified
            </Link>
            <Link
              href="/buyer/categories"
              className="text-xs font-semibold text-emerald-200 hover:text-white flex items-center gap-1"
            >
              <span>Explore All Categories</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Ambient Produce Graphics */}
        <div className="absolute -right-8 -bottom-10 w-72 h-72 opacity-20 pointer-events-none rounded-full bg-emerald-400 blur-2xl" />
      </div>

      {/* 3. Category Horizontal Pills */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">
            Produce Categories
          </h2>
          <Link
            href="/buyer/categories"
            className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/buyer/search?category=${encodeURIComponent(cat.name)}`}
              className="shrink-0 flex flex-col items-center gap-2 p-3 rounded-2xl bg-white border border-slate-200/80 hover:border-emerald-500 transition-all hover:shadow-md hover:-translate-y-0.5 w-24 text-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <span className="text-[11px] font-bold text-slate-700 group-hover:text-emerald-800 transition-colors truncate w-full">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* 4. Recommended For You */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">
              Recommended for You
            </h2>
            <p className="text-xs text-slate-500">Curated based on seasonal harvest quality and best buyer reviews.</p>
          </div>
          <Link
            href="/buyer/search"
            className="text-xs font-bold text-emerald-700 hover:underline"
          >
            See More
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recommended.map((prod) => {
            const wishlisted = isWishlisted(prod.id);

            return (
              <div
                key={prod.id}
                className="group rounded-3xl bg-white border border-slate-200/80 hover:border-emerald-500/80 transition-all duration-200 overflow-hidden shadow-xs hover:shadow-xl flex flex-col justify-between"
              >
                {/* Image Container */}
                <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                  <Link href={`/buyer/products/${prod.id}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>

                  {/* Quality Badge */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-mono font-bold">
                      Grade {prod.qualityGrade}
                    </span>
                    {prod.isOrganic && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[9px] font-bold flex items-center gap-1">
                        <Leaf className="w-2.5 h-2.5" />
                        Organic
                      </span>
                    )}
                  </div>

                  {/* Wishlist button */}
                  <button
                    onClick={() => toggleWishlist(prod.id)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-xs text-slate-600 hover:text-rose-600 shadow-md transition-colors"
                  >
                    <Heart
                      className={`w-4 h-4 ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`}
                    />
                  </button>

                  {/* Freshness banner */}
                  <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md text-[10px] text-emerald-800 font-semibold">
                    {prod.freshnessScore}% Freshness Index
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                      <span className="font-mono text-emerald-700 font-semibold">{prod.category}</span>
                      <span className="flex items-center gap-1 text-amber-600 font-bold">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        {prod.farmerRating} ({prod.reviewsCount})
                      </span>
                    </div>

                    <Link href={`/buyer/products/${prod.id}`}>
                      <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
                        {prod.name}
                      </h3>
                    </Link>

                    <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                      <span>By {prod.farmerName}</span>
                      {prod.isVerifiedFarmer && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                    </p>
                  </div>

                  {/* Price & Add to Cart */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="text-base font-black text-slate-900">
                        ₹{prod.price}
                        <span className="text-xs font-normal text-slate-500 font-mono">/{prod.unit}</span>
                      </div>
                      <div className="text-[10px] text-emerald-700 font-medium">
                        {prod.availableQty} {prod.unit} available
                      </div>
                    </div>

                    <button
                      onClick={() => addToCart(prod, 1)}
                      className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 transition-all hover:scale-105"
                      title="Add to Cart"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Fresh Products (Harvested Today) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <span>Fresh Morning Harvest</span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full font-mono">
                TODAY
              </span>
            </h2>
            <p className="text-xs text-slate-500">Hand-picked this morning from nearby farm orchards.</p>
          </div>
          <Link
            href="/buyer/search?sort=freshest"
            className="text-xs font-bold text-emerald-700 hover:underline"
          >
            View Freshest
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {freshToday.map((prod) => (
            <div
              key={prod.id}
              className="p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-emerald-500/80 transition-all flex items-center gap-3.5 shadow-xs hover:shadow-md"
            >
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-mono text-emerald-700 font-bold uppercase tracking-wider">
                  {prod.harvestDate}
                </span>
                <Link href={`/buyer/products/${prod.id}`}>
                  <h4 className="text-xs font-bold text-slate-900 truncate hover:text-emerald-700">
                    {prod.name}
                  </h4>
                </Link>
                <div className="text-xs font-black text-slate-900 mt-1">
                  ₹{prod.price}/{prod.unit}
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  {prod.farmerLocation.district}, {prod.farmerLocation.state}
                </div>
              </div>

              <button
                onClick={() => addToCart(prod, 1)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-700 transition-colors"
                title="Add to Cart"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Nearby Farmers Carousel */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">
              Nearby Verified Farmers
            </h2>
            <p className="text-xs text-slate-500">Know the growers behind your daily food.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {NEARBY_FARMERS.map((farmer) => (
            <div
              key={farmer.id}
              className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all space-y-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-200 border-2 border-emerald-500 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={farmer.photo} alt={farmer.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-extrabold text-sm text-slate-900">{farmer.name}</h3>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="text-xs text-emerald-800 font-semibold">{farmer.farm}</div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span>{farmer.location} • {farmer.distance}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {farmer.crops.map((c) => (
                  <span
                    key={c}
                    className="text-[10px] px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium"
                  >
                    {c}
                  </span>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-amber-600 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span>{farmer.rating} ({farmer.reviews} reviews)</span>
                </div>

                <Link
                  href={`/buyer/chat?farmer=${encodeURIComponent(farmer.name)}`}
                  className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition-colors"
                >
                  Contact Farmer
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
