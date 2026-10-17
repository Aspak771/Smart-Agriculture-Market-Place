'use client';

import React, { useState } from 'react';
import {
  Star,
  CheckCircle2,
  Camera,
  MessageSquare,
  ThumbsUp,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';
import { INITIAL_REVIEWS } from '@/lib/data/marketplaceSeedData';
import { ProductReview } from '@/lib/types/marketplace';

export default function BuyerReviewsPage() {
  const { products, user } = useMarketplace();

  const [reviewsList, setReviewsList] = useState<ProductReview[]>(INITIAL_REVIEWS);
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || 'prod-tomato-01');

  // Form states
  const [overallRating, setOverallRating] = useState(5);
  const [qualityRating, setQualityRating] = useState(5);
  const [freshnessRating, setFreshnessRating] = useState(5);
  const [farmerRating, setFarmerRating] = useState(5);
  const [deliveryRating, setDeliveryRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittedToast, setSubmittedToast] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const newRev: ProductReview = {
      id: `rev-${Date.now()}`,
      productId: selectedProductId,
      buyerName: user?.name || 'Verified Buyer',
      buyerLocation: `${user?.district || 'Bengaluru'}, ${user?.state || 'KA'}`,
      rating: overallRating,
      qualityRating,
      freshnessRating,
      farmerRating,
      deliveryRating,
      comment,
      createdAt: 'Just now',
      verifiedPurchase: true,
      helpfulCount: 0,
    };

    setReviewsList([newRev, ...reviewsList]);
    setComment('');
    setSubmittedToast(true);
    setTimeout(() => setSubmittedToast(false), 3000);
  };

  const StarSelector = ({
    value,
    onChange,
    label,
  }: {
    value: number;
    onChange: (val: number) => void;
    label: string;
  }) => (
    <div className="flex items-center justify-between py-1">
      <span className="text-xs font-semibold text-slate-700">{label}</span>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className="p-1 text-slate-300 hover:text-amber-500 transition-colors"
          >
            <Star
              className={`w-4 h-4 ${
                star <= value ? 'fill-amber-500 text-amber-500' : 'text-slate-300'
              }`}
            />
          </button>
        ))}
        <span className="text-xs font-mono font-bold text-slate-700 ml-1">{value}/5</span>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Produce Reviews & Ratings
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Share your feedback on produce freshness, packaging quality, and direct farmer service.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left 2 Cols: Existing Reviews Feed */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-base font-extrabold text-slate-900">
            Recent Verified Reviews ({reviewsList.length})
          </h2>

          <div className="space-y-3">
            {reviewsList.map((rev) => (
              <div
                key={rev.id}
                className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm text-slate-900">{rev.buyerName}</span>
                      {rev.verifiedPurchase && (
                        <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.2 rounded-full font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Verified Purchase</span>
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-400">
                      {rev.buyerLocation} • {rev.createdAt}
                    </span>
                  </div>

                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>

                {/* Sub-ratings badges */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 text-[10px] font-mono">
                  <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-medium">
                    Quality: {rev.qualityRating}/5
                  </span>
                  <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-medium">
                    Freshness: {rev.freshnessRating}/5
                  </span>
                  <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-medium">
                    Farmer: {rev.farmerRating}/5
                  </span>
                  <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-medium">
                    Delivery: {rev.deliveryRating}/5
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Write a Review Form */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-5 h-fit sticky top-24">
          <h2 className="text-base font-extrabold text-slate-900">Write a Review</h2>

          {submittedToast && (
            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Review published to the marketplace!</span>
            </div>
          )}

          <form onSubmit={handleSubmitReview} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-1">
                Select Produce Crop
              </label>
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-emerald-600"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.farmerName})
                  </option>
                ))}
              </select>
            </div>

            {/* Star ratings breakdown */}
            <div className="space-y-1 p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <StarSelector
                label="Overall Rating"
                value={overallRating}
                onChange={setOverallRating}
              />
              <StarSelector
                label="Product Quality"
                value={qualityRating}
                onChange={setQualityRating}
              />
              <StarSelector
                label="Freshness"
                value={freshnessRating}
                onChange={setFreshnessRating}
              />
              <StarSelector
                label="Farmer Grower"
                value={farmerRating}
                onChange={setFarmerRating}
              />
              <StarSelector
                label="Delivery Speed"
                value={deliveryRating}
                onChange={setDeliveryRating}
              />
            </div>

            {/* Written comment */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-1">
                Your Feedback
              </label>
              <textarea
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Describe freshness, taste, and packaging..."
                className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Review</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
