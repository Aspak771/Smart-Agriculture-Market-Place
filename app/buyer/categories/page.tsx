'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Sprout, ArrowRight } from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';
import { ProductCategory } from '@/lib/types/marketplace';

const CATEGORY_DETAILS: {
  category: ProductCategory;
  title: string;
  icon: string;
  count: string;
  description: string;
  image: string;
  popularItems: string[];
}[] = [
  {
    category: 'Vegetables',
    title: 'Farm Fresh Vegetables',
    icon: '🥕',
    count: '14 Varieties',
    description: 'Tomatoes, Red Onions, Golden Potatoes, Carrots, Cabbage, Brinjal & Green Chillies.',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80',
    popularItems: ['Hybrid Tomatoes', 'Nashik Red Onions', 'Agra Potatoes', 'Ooty Carrots'],
  },
  {
    category: 'Fruits',
    title: 'Seasonal Orchard Fruits',
    icon: '🥭',
    count: '8 Varieties',
    description: 'Ratnagiri Alphonso Mangoes, Robusta Bananas, Nagpur Oranges & Kashmir Apples.',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80',
    popularItems: ['Alphonso Mangoes', 'Robusta Bananas', 'Nagpur Oranges'],
  },
  {
    category: 'Grains',
    title: 'Paddy, Rice & Whole Wheat',
    icon: '🌾',
    count: '6 Varieties',
    description: 'Aged Basmati 1121, Sona Masoori, MP Sharbati Wheat, Organic Barley & Millets.',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80',
    popularItems: ['Basmati 1121 Rice', 'MP Sharbati Wheat', 'Finger Millet (Ragi)'],
  },
  {
    category: 'Pulses',
    title: 'Unpolished Dals & Legumes',
    icon: '🌱',
    count: '9 Varieties',
    description: 'Gulbarga Organic Toor Dal, Moong Whole, Chana Dal & Black Urad.',
    image: 'https://images.unsplash.com/photo-1585994192701-f1a505c817ea?auto=format&fit=crop&w=600&q=80',
    popularItems: ['Unpolished Toor Dal', 'Green Moong', 'Kabuli Chana'],
  },
  {
    category: 'Spices',
    title: 'Pure Aromatic Indian Spices',
    icon: '🌶️',
    count: '11 Varieties',
    description: 'Wayanad Black Pepper, Guntur Chillies, Salem Turmeric, Cumin & Cardamom.',
    image: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=600&q=80',
    popularItems: ['Wayanad Black Pepper', 'Guntur Green Chillies', 'Salem Turmeric'],
  },
  {
    category: 'Dairy',
    title: 'A2 Vedic Milk & Ghee',
    icon: '🥛',
    count: '4 Varieties',
    description: 'A2 Gir Cow Milk, Bilona Cow Ghee, Farm Fresh Paneer & Organic Butter.',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80',
    popularItems: ['Gir Cow A2 Milk', 'Bilona Desi Ghee', 'Fresh Paneer'],
  },
  {
    category: 'Seeds',
    title: 'Certified High-Yield Seeds',
    icon: '🌻',
    count: '15 Varieties',
    description: 'Hybrid Tomato seeds, Onion seeds, Cotton seeds & Organic Vegetable seed kits.',
    image: 'https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?auto=format&fit=crop&w=600&q=80',
    popularItems: ['Hybrid Tomato F1', 'Nasik Red Onion Seed', 'Kitchen Garden Kit'],
  },
  {
    category: 'Fertilizers',
    title: 'Bio-Fertilizers & Soil Health',
    icon: '🌿',
    count: '12 Varieties',
    description: 'Cold-pressed Neem Cake, Vermicompost, Seaweed Extract & NPK Bio-consortium.',
    image: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=600&q=80',
    popularItems: ['Neem Cake Meal', 'Enriched Vermicompost', 'Jeevamrutha Culture'],
  },
  {
    category: 'Farming Tools',
    title: 'Modern Agritech Tools',
    icon: '🚜',
    count: '8 Varieties',
    description: 'Drip lateral kits, Soil moisture probes, Solar insect traps & Manual weeders.',
    image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=600&q=80',
    popularItems: ['Drip Lateral Pipe', 'Soil Moisture Probe', 'Pheromone Traps'],
  },
  {
    category: 'Organic Products',
    title: '100% Certified Organic',
    icon: '🍃',
    count: '24 Varieties',
    description: 'NPOP & Jaivik Bharat certified fruits, pulses, cold-pressed oils & natural jaggery.',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    popularItems: ['Organic Jaggery Powder', 'Cold-Pressed Groundnut Oil', 'Wild Honey'],
  },
  {
    category: 'Other',
    title: 'Allied Farm Harvests',
    icon: '📦',
    count: '5 Varieties',
    description: 'Mushroom cultivation spawns, sugarcane jaggery blocks & bio-packaging crates.',
    image: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=600&q=80',
    popularItems: ['Oyster Mushroom Spawns', 'Sugarcane Jaggery', 'Eco Crates'],
  },
];

export default function BuyerCategoriesPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-xs text-emerald-700 font-mono font-bold">
          <Sprout className="w-4 h-4" />
          <span>ALL AGRICULTURAL CATALOGUES</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
          Produce Categories
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Browse verified Indian farm crops by category with wholesale & retail direct pricing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {CATEGORY_DETAILS.map((cat) => (
          <Link
            key={cat.category}
            href={`/buyer/search?category=${encodeURIComponent(cat.category)}`}
            className="group rounded-3xl bg-white border border-slate-200/80 hover:border-emerald-500/80 p-5 shadow-xs hover:shadow-xl transition-all duration-200 flex flex-col justify-between hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <span className="text-[11px] font-mono font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full">
                  {cat.count}
                </span>
              </div>

              <h3 className="text-base font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors">
                {cat.title}
              </h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                {cat.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {cat.popularItems.map((item) => (
                  <span
                    key={item}
                    className="text-[10px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded-md border border-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700 group-hover:translate-x-1 transition-transform">
              <span>View Available Harvests</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
