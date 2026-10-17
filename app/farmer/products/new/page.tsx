'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Sprout,
  Upload,
  Eye,
  CheckCircle2,
  AlertCircle,
  Camera,
  ChevronLeft,
  X,
  Leaf,
  MapPin,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';
import { ProductCategory } from '@/lib/types/marketplace';

export default function AddProductPage() {
  const router = useRouter();
  const { addProduct, user } = useMarketplace();

  // Form states
  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Vegetables');
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
  ]);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [quantity, setQuantity] = useState(250);
  const [unit, setUnit] = useState<'kg' | 'quintal' | 'crate' | 'dozen' | 'bag'>('kg');
  const [price, setPrice] = useState(40);
  const [qualityGrade, setQualityGrade] = useState<'A+' | 'A' | 'B'>('A+');
  const [harvestDate, setHarvestDate] = useState('Tomorrow Morning 06:00 AM');
  const [availability, setAvailability] = useState('Immediate Dispatch');
  const [description, setDescription] = useState('');
  const [isOrganic, setIsOrganic] = useState(true);
  const [organicCertNo, setOrganicCertNo] = useState('KA-ORG-2026-9041');
  const [farmVillage, setFarmVillage] = useState(user?.villageOrCity || 'Koppa');
  const [farmDistrict, setFarmDistrict] = useState(user?.district || 'Mandya');
  const [farmState, setFarmState] = useState(user?.state || 'Karnataka');

  // Preview modal
  const [showPreview, setShowPreview] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const CATEGORIES: ProductCategory[] = [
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
    'Other',
  ];

  const handleAddImageUrl = () => {
    if (imageUrlInput.trim()) {
      setImages([...images, imageUrlInput.trim()]);
      setImageUrlInput('');
    }
  };

  const handleRemoveImage = (idx: number) => {
    setImages(images.filter((_, i) => i !== idx));
  };

  const validateForm = () => {
    if (!productName.trim()) {
      setErrorMsg('Product name is required.');
      return false;
    }
    if (price <= 0) {
      setErrorMsg('Selling price must be greater than zero.');
      return false;
    }
    if (quantity <= 0) {
      setErrorMsg('Available quantity must be greater than zero.');
      return false;
    }
    if (images.length === 0) {
      setErrorMsg('Please upload or provide at least one product photo.');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      addProduct({
        name: productName,
        category,
        images,
        price,
        unit,
        availableQty: quantity,
        farmerId: user?.id || 'farmer-ramesh-01',
        farmerName: user?.name || 'Ramesh Patel',
        farmName: user?.farmName || 'Patel Organic Bio-Farms',
        farmerLocation: {
          village: farmVillage,
          district: farmDistrict,
          state: farmState,
        },
        farmerRating: 4.9,
        isVerifiedFarmer: true,
        qualityGrade,
        harvestDate,
        isOrganic,
        organicCertNo: isOrganic ? organicCertNo : undefined,
        freshnessScore: 98,
        description: description || 'Fresh farm-gate harvest freshly gathered under organic certified protocols.',
        deliveryEstimateDays: '1-2 Days',
        status: 'IN_STOCK',
      });
      setIsSubmitting(false);
      router.push('/farmer/products');
    }, 600);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/farmer/products"
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-emerald-700"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Products</span>
        </Link>
        <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
          DIRECT LISTING
        </span>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Add New Agricultural Product
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            List your crop directly on the marketplace for retail buyers and bulk commercial procurers.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSaveProduct} className="space-y-5">
          {/* Product Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-1.5">
                Product / Crop Name *
              </label>
              <input
                type="text"
                required
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="e.g. Fresh Hybrid Red Tomatoes"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-1.5">
                Produce Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white focus:outline-none focus:border-emerald-600"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Photos Upload / URL Management */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <label className="block text-xs font-bold text-slate-800 uppercase font-mono">
              Product Images Gallery
            </label>

            <div className="flex flex-wrap gap-3">
              {images.map((img, idx) => (
                <div
                  key={idx}
                  className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-200 border border-slate-300 group"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt="Product" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="absolute top-1 right-1 bg-rose-600 text-white p-1 rounded-full opacity-90 hover:opacity-100"
                    title="Remove"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-1">
              <input
                type="url"
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                placeholder="Paste high-res image URL (Unsplash or CDN)..."
                className="flex-1 p-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-emerald-600"
              />
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors"
              >
                Add Image
              </button>
            </div>
          </div>

          {/* Pricing, Quantity & Unit */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-1.5">
                Selling Price (₹) *
              </label>
              <input
                type="number"
                required
                min="1"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                placeholder="40"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-mono focus:outline-none focus:border-emerald-600 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-1.5">
                Available Quantity *
              </label>
              <input
                type="number"
                required
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                placeholder="250"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-mono focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-1.5">
                Measurement Unit *
              </label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as any)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white focus:outline-none focus:border-emerald-600"
              >
                <option value="kg">Per kg</option>
                <option value="quintal">Per quintal (100 kg)</option>
                <option value="crate">Per crate (25 kg)</option>
                <option value="dozen">Per dozen</option>
                <option value="bag">Per bag (50 kg)</option>
              </select>
            </div>
          </div>

          {/* Quality Grade & Harvest Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-1.5">
                Quality / AGMARK Grade
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['A+', 'A', 'B'] as const).map((grade) => (
                  <button
                    key={grade}
                    type="button"
                    onClick={() => setQualityGrade(grade)}
                    className={`py-2 rounded-xl text-xs font-bold font-mono transition-colors border ${
                      qualityGrade === grade
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Grade {grade}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-1.5">
                Harvest Date / Time
              </label>
              <input
                type="text"
                value={harvestDate}
                onChange={(e) => setHarvestDate(e.target.value)}
                placeholder="e.g. Today 06:00 AM or Tomorrow"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>

          {/* Organic Status */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                <Leaf className="w-4 h-4 text-emerald-600" />
                <span>Is this crop 100% Organic Certified?</span>
              </label>
              <input
                type="checkbox"
                checked={isOrganic}
                onChange={(e) => setIsOrganic(e.target.checked)}
                className="rounded border-slate-300 text-emerald-600 focus:ring-0 w-4 h-4"
              />
            </div>

            {isOrganic && (
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase font-mono mb-1">
                  Organic Certification / NPOP License Number
                </label>
                <input
                  type="text"
                  value={organicCertNo}
                  onChange={(e) => setOrganicCertNo(e.target.value)}
                  placeholder="e.g. IN-ORG-2026-9041"
                  className="w-full p-2 rounded-xl border border-slate-200 text-xs bg-white font-mono focus:outline-none focus:border-emerald-600"
                />
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-1.5">
              Crop Description & Variety Notes
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe variety, Brix sweetness level, water source, or storage instructions..."
              className="w-full p-3 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-emerald-600"
            />
          </div>

          {/* Action Buttons: Preview & Save */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                if (validateForm()) setShowPreview(true);
              }}
              className="py-3 px-4 rounded-2xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Eye className="w-4 h-4" />
              <span>Preview Product</span>
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.01] disabled:opacity-50"
            >
              <span>{isSubmitting ? 'Listing Crop...' : 'Publish Product'}</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Live Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="text-xs font-mono font-bold text-emerald-800 uppercase">
                BUYER PREVIEW CARD
              </span>
              <button
                onClick={() => setShowPreview(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={images[0]} alt="" className="w-full h-full object-cover" />
              <div className="absolute top-2 left-2 bg-slate-900/80 text-white px-2 py-0.5 rounded text-[10px] font-mono">
                Grade {qualityGrade}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase">
                {category}
              </span>
              <h3 className="font-extrabold text-base text-slate-900">{productName}</h3>
              <div className="text-lg font-black text-slate-900 font-mono mt-1">
                ₹{price} <span className="text-xs text-slate-500 font-normal">/{unit}</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {quantity} {unit} ready for harvest • {farmDistrict}, {farmState}
              </p>
            </div>

            <button
              onClick={() => setShowPreview(false)}
              className="w-full py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-xl"
            >
              Looks Great! Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
