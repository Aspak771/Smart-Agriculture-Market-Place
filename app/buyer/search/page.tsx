'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  Filter,
  X,
  SlidersHorizontal,
  Star,
  CheckCircle2,
  Plus,
  Heart,
  RotateCcw,
  Sparkles,
  MapPin,
  Leaf,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';
import { ProductCategory } from '@/lib/types/marketplace';

function BuyerSearchContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialOrganic = searchParams.get('organic') === 'true';

  const { products, addToCart, toggleWishlist, isWishlisted } = useMarketplace();

  // Search input & history
  const [query, setQuery] = useState('');
  const [searchHistory, setSearchHistory] = useState<string[]>([
    'Tomatoes',
    'Nashik Onion',
    'Basmati Rice',
    'Organic Dal',
  ]);

  // Filters
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [minRating, setMinRating] = useState<number>(0);
  const [onlyOrganic, setOnlyOrganic] = useState<boolean>(initialOrganic);
  const [selectedGrade, setSelectedGrade] = useState<string>('All');
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(true);
  const [sortBy, setSortBy] = useState<string>('popularity');
  const [showFilterDrawer, setShowFilterDrawer] = useState<boolean>(false);

  const CATEGORIES = [
    'All',
    'Vegetables',
    'Fruits',
    'Grains',
    'Pulses',
    'Spices',
    'Dairy',
    'Seeds',
    'Fertilizers',
    'Farming Tools',
    'Organic Products',
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !searchHistory.includes(query.trim())) {
      setSearchHistory([query.trim(), ...searchHistory.slice(0, 5)]);
    }
  };

  const handleChipClick = (term: string) => {
    setQuery(term);
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setMaxPrice(1000);
    setMinRating(0);
    setOnlyOrganic(false);
    setSelectedGrade('All');
    setOnlyAvailable(true);
    setSortBy('popularity');
  };

  // Filter and sort execution
  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      // Query check (name, farmerName, location, category)
      if (query.trim()) {
        const q = query.toLowerCase();
        const matchName = p.name.toLowerCase().includes(q);
        const matchFarmer = p.farmerName.toLowerCase().includes(q);
        const matchCat = p.category.toLowerCase().includes(q);
        const matchLoc =
          p.farmerLocation.district.toLowerCase().includes(q) ||
          p.farmerLocation.state.toLowerCase().includes(q);
        if (!matchName && !matchFarmer && !matchCat && !matchLoc) return false;
      }

      // Category check
      if (selectedCategory !== 'All' && p.category !== selectedCategory) {
        return false;
      }

      // Price filter
      if (p.price > maxPrice) return false;

      // Rating filter
      if (minRating > 0 && p.farmerRating < minRating) return false;

      // Organic filter
      if (onlyOrganic && !p.isOrganic) return false;

      // Quality grade
      if (selectedGrade !== 'All' && p.qualityGrade !== selectedGrade) return false;

      // Availability
      if (onlyAvailable && p.status === 'OUT_OF_STOCK') return false;

      return true;
    });

    // Sort
    return list.sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.farmerRating - a.farmerRating;
      if (sortBy === 'freshest') return b.freshnessScore - a.freshnessScore;
      // default: popularity
      return b.soldQty - a.soldQty;
    });
  }, [
    products,
    query,
    selectedCategory,
    maxPrice,
    minRating,
    onlyOrganic,
    selectedGrade,
    onlyAvailable,
    sortBy,
  ]);

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="space-y-3">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Search Crops & Farmers
        </h1>

        <form onSubmit={handleSearchSubmit} className="relative flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by crop, farmer name, state, or district..."
              className="w-full pl-12 pr-10 py-3 rounded-2xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-xs"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowFilterDrawer(!showFilterDrawer)}
            className="md:hidden p-3 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200"
            title="Filters"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </form>

        {/* Recent Searches Chips */}
        {searchHistory.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto py-1 text-xs">
            <span className="text-slate-400 font-semibold shrink-0">Recent:</span>
            {searchHistory.map((item) => (
              <button
                key={item}
                onClick={() => handleChipClick(item)}
                className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-800 shrink-0 font-medium transition-colors"
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => setSearchHistory([])}
              className="text-[11px] text-slate-400 hover:text-slate-600 ml-auto shrink-0 underline"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Main Grid with Filters Sidebar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Desktop Filter Column */}
        <div className="hidden md:block space-y-5 bg-white p-5 rounded-3xl border border-slate-200 shadow-xs h-fit sticky top-24">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2 text-sm font-black text-slate-900">
              <Filter className="w-4 h-4 text-emerald-600" />
              <span>Filters</span>
            </div>
            <button
              onClick={resetFilters}
              className="text-xs text-emerald-700 hover:underline flex items-center gap-1 font-semibold"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-2">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-emerald-600"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Max Price */}
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 uppercase font-mono mb-1">
              <span>Max Price</span>
              <span className="text-emerald-700 font-mono">₹{maxPrice}</span>
            </div>
            <input
              type="range"
              min="20"
              max="1000"
              step="10"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>

          {/* Organic Only Toggle */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
              <Leaf className="w-4 h-4 text-emerald-600" />
              <span>Organic Certified Only</span>
            </label>
            <input
              type="checkbox"
              checked={onlyOrganic}
              onChange={(e) => setOnlyOrganic(e.target.checked)}
              className="rounded border-slate-300 text-emerald-600 focus:ring-0 w-4 h-4"
            />
          </div>

          {/* Quality Grade */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-2">
              Quality Grade
            </label>
            <div className="grid grid-cols-4 gap-1.5 text-xs">
              {['All', 'A+', 'A', 'B'].map((grade) => (
                <button
                  key={grade}
                  onClick={() => setSelectedGrade(grade)}
                  className={`py-1.5 rounded-xl font-bold font-mono transition-colors ${
                    selectedGrade === grade
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {grade}
                </button>
              ))}
            </div>
          </div>

          {/* Minimum Rating */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-2">
              Farmer Rating
            </label>
            <div className="flex items-center gap-1">
              {[0, 3, 4, 4.5].map((star) => (
                <button
                  key={star}
                  onClick={() => setMinRating(star)}
                  className={`flex-1 py-1.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors ${
                    minRating === star
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {star === 0 ? 'All' : `${star}★`}
                </button>
              ))}
            </div>
          </div>

          {/* Available in Stock */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-bold text-slate-700">In-Stock Only</span>
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="rounded border-slate-300 text-emerald-600 focus:ring-0 w-4 h-4"
            />
          </div>
        </div>

        {/* Results Area */}
        <div className="md:col-span-3 space-y-4">
          {/* Top Sort & Count Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white p-3.5 rounded-2xl border border-slate-200 text-xs">
            <span className="font-semibold text-slate-600">
              Showing <span className="text-slate-900 font-bold">{filteredProducts.length}</span> verified produce items
            </span>

            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-mono uppercase text-[11px]">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1 text-xs font-semibold text-slate-800 focus:outline-none"
              >
                <option value="popularity">Popularity (Best Selling)</option>
                <option value="freshest">Freshest Harvest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Farmer Rating</option>
              </select>
            </div>
          </div>

          {/* Product Cards List */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProducts.map((prod) => {
                const wishlisted = isWishlisted(prod.id);

                return (
                  <div
                    key={prod.id}
                    className="group rounded-3xl bg-white border border-slate-200/80 hover:border-emerald-500/80 transition-all duration-200 overflow-hidden shadow-xs hover:shadow-xl flex flex-col justify-between"
                  >
                    <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                      <Link href={`/buyer/products/${prod.id}`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </Link>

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

                      <button
                        onClick={() => toggleWishlist(prod.id)}
                        className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-xs text-slate-600 hover:text-rose-600 shadow-md transition-colors"
                      >
                        <Heart
                          className={`w-4 h-4 ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`}
                        />
                      </button>

                      <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md text-[10px] text-emerald-800 font-semibold">
                        {prod.freshnessScore}% Freshness
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                          <span className="font-mono text-emerald-700 font-semibold">{prod.category}</span>
                          <span className="flex items-center gap-1 text-amber-600 font-bold">
                            <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                            {prod.farmerRating}
                          </span>
                        </div>

                        <Link href={`/buyer/products/${prod.id}`}>
                          <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
                            {prod.name}
                          </h3>
                        </Link>

                        <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                          <span>{prod.farmerName} • {prod.farmerLocation.district}</span>
                          {prod.isVerifiedFarmer && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <div className="text-base font-black text-slate-900">
                            ₹{prod.price}
                            <span className="text-xs font-normal text-slate-500 font-mono">/{prod.unit}</span>
                          </div>
                          <div className="text-[10px] text-emerald-700 font-medium">
                            {prod.availableQty} {prod.unit} left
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
          ) : (
            /* Professional Empty State */
            <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                <Search className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900">No Produce Found</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  We couldn&apos;t find crops matching your exact search filters. Try adjusting price range, quality grades, or resetting filters.
                </p>
              </div>
              <button
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BuyerSearchPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto py-12 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-emerald-600 border-t-transparent animate-spin" />
        </div>
      }
    >
      <BuyerSearchContent />
    </Suspense>
  );
}
