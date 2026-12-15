import React, { useState } from 'react';
import { productsData } from '../Data/products';
import { Shield, ArrowRight, Layers, Sliders, X, CheckCircle2 } from 'lucide-react';

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = [
    { id: 'all', label: 'All Systems' },
    { id: 'hydrogen', label: 'Green Hydrogen Systems' },
    { id: 'aerospace', label: 'Aerospace & Defense' },
    { id: 'mobility', label: 'Clean Mobility' }
  ];

  const filteredProducts =
    activeCategory === 'all'
      ? productsData
      : productsData.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-[#040810] min-h-screen py-16 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Enterprise Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold tracking-wider uppercase">
            <Shield className="w-3.5 h-3.5" /> High-Altitude & Industrial Grade Architecture
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            DeepTech Engineering Systems
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
            Indigenous defense-grade hydrogen fuel-cell platforms, propulsion testbeds, and clean mobility architectures designed for mission-critical deployments.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-800/80 pb-6">
          {categories.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wide transition-all flex items-center gap-2 cursor-pointer ${
                activeCategory === tab.id
                  ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" /> {tab.label}
            </button>
          ))}
        </div>

        {/* Compact Enterprise Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProducts.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedProduct(item)}
              className="bg-slate-900/40 border border-slate-800/90 rounded-2xl overflow-hidden hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between group shadow-2xl backdrop-blur-md cursor-pointer"
            >
              <div className="grid sm:grid-cols-12 gap-6 p-6 items-center">
                {/* Media Section */}
                <div className="sm:col-span-5 relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 h-48">
                  {item.video ? (
                    <video
                      src={item.video}
                      poster={item.img}
                      className="w-full h-full object-cover"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  ) : (
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <span className="absolute top-3 left-3 text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-slate-950/90 text-emerald-400 border border-emerald-500/30">
                    {item.categoryLabel}
                  </span>
                </div>

                {/* Compact Info Section (3 lines max) */}
                <div className="sm:col-span-7 space-y-2.5">
                  <span className="text-[11px] font-mono text-emerald-400 font-semibold tracking-wider uppercase block">
                    {item.tagline}
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white group-hover:text-emerald-400 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {item.desc}
                  </p>
                </div>
              </div>

              {/* Action Bar */}
              <div className="px-6 py-3.5 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                  <Layers className="w-3.5 h-3.5 text-emerald-400" /> Defense Standard Architecture
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProduct(item);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800/80 group-hover:bg-emerald-500 group-hover:text-slate-950 border border-slate-700/60 text-emerald-400 font-bold text-xs transition-all flex items-center gap-2 cursor-pointer"
                >
                  View Full Overview <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Detailed Information Modal on Card Open */}
      {selectedProduct && (
        <div
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#080f1e] border border-slate-700/80 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl my-8 animate-fadeIn"
          >
            {/* Modal Top Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/80">
              <span className="text-xs font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                {selectedProduct.categoryLabel}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Media + Full Information */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[82vh] overflow-y-auto">
              <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 h-64 sm:h-80">
                {selectedProduct.video ? (
                  <video
                    src={selectedProduct.video}
                    poster={selectedProduct.img}
                    className="w-full h-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                  />
                ) : (
                  <img
                    src={selectedProduct.img}
                    alt={selectedProduct.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="space-y-3">
                <p className="text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase">
                  {selectedProduct.tagline}
                </p>
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  {selectedProduct.title}
                </h2>
              </div>

              {/* Key Highlights Chips from Tagline */}
              <div className="flex flex-wrap gap-2">
                {selectedProduct.tagline.split('•').map((tag, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    {tag.trim()}
                  </span>
                ))}
              </div>

              {/* Full Brochure Description */}
              <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-5 space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                  System Overview & Engineering Architecture
                </h4>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {selectedProduct.desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}