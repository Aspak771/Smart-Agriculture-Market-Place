'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Package,
  PlusCircle,
  Edit2,
  Trash2,
  PauseCircle,
  PlayCircle,
  TrendingUp,
  AlertTriangle,
  Boxes,
  CheckCircle2,
  X,
} from 'lucide-react';
import { useMarketplace } from '@/lib/context/MarketplaceContext';

export default function FarmerProductsPage() {
  const { products, deleteProduct, updateProductStock } = useMarketplace();

  // Tabs: 'All' | 'In Stock' | 'Low Stock' | 'Out of Stock'
  const [activeTab, setActiveTab] = useState<string>('All');

  // Stock update modal state
  const [editingStockProduct, setEditingStockProduct] = useState<typeof products[0] | null>(null);
  const [newStockQty, setNewStockQty] = useState(0);

  // Status toggle state
  const [pausedList, setPausedList] = useState<string[]>([]);

  const filtered = products.filter((p) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'In Stock') return p.availableQty > 50 && !pausedList.includes(p.id);
    if (activeTab === 'Low Stock') return p.availableQty <= 50 && p.availableQty > 0;
    if (activeTab === 'Out of Stock') return p.availableQty === 0 || pausedList.includes(p.id);
    return true;
  });

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to remove "${name}" from your active marketplace listings?`)) {
      deleteProduct(id);
    }
  };

  const handleTogglePause = (id: string) => {
    if (pausedList.includes(id)) {
      setPausedList(pausedList.filter((x) => x !== id));
    } else {
      setPausedList([...pausedList, id]);
    }
  };

  const handleSaveStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStockProduct) {
      updateProductStock(editingStockProduct.id, Number(newStockQty));
      setEditingStockProduct(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            My Farm Produce Listings
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage your listed crop harvest quantities, prices, and marketplace status.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/farmer/inventory"
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Boxes className="w-4 h-4 text-emerald-600" />
            <span>Smart Inventory</span>
          </Link>
          <Link
            href="/farmer/products/new"
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-emerald-600/20 transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add New Product</span>
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        {['All', 'In Stock', 'Low Stock', 'Out of Stock'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-2xl font-bold transition-all shrink-0 ${
              activeTab === tab
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((prod) => {
          const isPaused = pausedList.includes(prod.id);
          const isLowStock = prod.availableQty <= 50 && prod.availableQty > 0;
          const isOutOfStock = prod.availableQty === 0;

          return (
            <div
              key={prod.id}
              className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-xs flex flex-col justify-between space-y-4 hover:border-emerald-500/50 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3.5">
                  <div className="relative w-18 h-18 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover" />
                    {isPaused && (
                      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center text-white text-[10px] font-mono font-bold">
                        PAUSED
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-mono text-emerald-700 font-bold uppercase">
                      {prod.category}
                    </span>
                    <h3 className="font-extrabold text-sm text-slate-900 truncate">
                      {prod.name}
                    </h3>
                    <div className="text-base font-black text-slate-900 mt-1 font-mono">
                      ₹{prod.price}
                      <span className="text-xs text-slate-400 font-normal">/{prod.unit}</span>
                    </div>
                  </div>
                </div>

                {/* Stock and Sales Metas */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-400 block uppercase font-mono">Available Stock</span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="font-bold text-slate-900 font-mono">
                        {prod.availableQty} {prod.unit}
                      </span>
                      {isLowStock && (
                        <span className="text-[9px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.2 rounded">
                          LOW
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-400 block uppercase font-mono">Total Sold</span>
                    <div className="font-bold text-emerald-700 font-mono mt-0.5">
                      {prod.soldQty} {prod.unit}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Update Stock, Pause, Delete */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setEditingStockProduct(prod);
                    setNewStockQty(prod.availableQty);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors flex items-center gap-1"
                >
                  <Edit2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Update Stock</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleTogglePause(prod.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-amber-600 hover:bg-slate-100 transition-colors"
                    title={isPaused ? 'Resume Listing' : 'Pause Listing'}
                  >
                    {isPaused ? <PlayCircle className="w-4 h-4 text-emerald-600" /> : <PauseCircle className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => handleDelete(prod.id, prod.name)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-slate-100 transition-colors"
                    title="Delete Product"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Update Stock Modal */}
      {editingStockProduct && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900">Update Stock Quantity</h3>
              <button
                onClick={() => setEditingStockProduct(null)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-900">{editingStockProduct.name}</span>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Current: {editingStockProduct.availableQty} {editingStockProduct.unit}
              </p>
            </div>

            <form onSubmit={handleSaveStock} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase font-mono mb-1">
                  New Available Stock ({editingStockProduct.unit})
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={newStockQty}
                  onChange={(e) => setNewStockQty(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-sm font-mono font-bold focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setEditingStockProduct(null)}
                  className="py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-md"
                >
                  Save Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
