import React from 'react';
import { useInventory } from '../context/InventoryContext';
import { Droplet, Sun, CheckCircle2, Layers, Plus, MapPin } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { 
    stats, 
    selectedStatus, 
    setSelectedStatus,
    selectedCategory,
    setSelectedCategory,
    categoriesList,
    selectedLocation,
    setSelectedLocation,
    locationsList,
    openAddModal 
  } = useInventory();

  return (
    <aside className="w-full lg:w-72 border-r border-[#E0E0D5] bg-[#FAF9F6] p-6 lg:p-8 flex flex-col justify-between shrink-0 overflow-y-auto">
      <div className="space-y-8">
        {/* Quick Filters Section */}
        <div>
          <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A1A19A] mb-4">
            สถานะพรรณไม้ (Quick Filters)
          </h3>
          <nav className="space-y-2">
            {/* All Filter */}
            <button
              onClick={() => setSelectedStatus('All')}
              className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-medium transition-all ${
                selectedStatus === 'All'
                  ? 'bg-white border border-[#E0E0D5] text-[#2D2D2A] shadow-2xs font-semibold'
                  : 'hover:bg-white/60 text-[#70706B]'
              }`}
            >
              <span className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#5A5A40]" />
                <span>ทั้งหมดทุกสถานะ</span>
              </span>
              <span className="font-mono text-xs opacity-60">{stats.totalCount}</span>
            </button>

            {/* Needs Water Filter */}
            <button
              onClick={() => setSelectedStatus('Needs Water')}
              className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-medium transition-all ${
                selectedStatus === 'Needs Water'
                  ? 'bg-white border border-[#D27D56]/40 text-[#D27D56] shadow-2xs font-semibold'
                  : 'hover:bg-white/60 text-[#70706B]'
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D27D56] shrink-0 animate-pulse"></span>
                <span>ต้องรดน้ำ (Needs Water)</span>
              </span>
              <span className="font-mono text-xs opacity-60">{stats.needsWaterCount}</span>
            </button>

            {/* Low Light Filter */}
            <button
              onClick={() => setSelectedStatus('Low Light')}
              className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-medium transition-all ${
                selectedStatus === 'Low Light'
                  ? 'bg-white border border-amber-300 text-amber-700 shadow-2xs font-semibold'
                  : 'hover:bg-white/60 text-[#70706B]'
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0"></span>
                <span>แสงน้อย (Low Light)</span>
              </span>
              <span className="font-mono text-xs opacity-60">{stats.lowLightCount}</span>
            </button>

            {/* Healthy Filter */}
            <button
              onClick={() => setSelectedStatus('Healthy')}
              className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-medium transition-all ${
                selectedStatus === 'Healthy'
                  ? 'bg-white border border-[#8DA08A] text-[#5A5A40] shadow-2xs font-semibold'
                  : 'hover:bg-white/60 text-[#70706B]'
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8DA08A] shrink-0"></span>
                <span>สมบูรณ์ดี (Healthy)</span>
              </span>
              <span className="font-mono text-xs opacity-60">{stats.healthyCount}</span>
            </button>
          </nav>
        </div>

        {/* Category Filters */}
        {categoriesList.length > 0 && (
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A1A19A] mb-3">
              หมวดหมู่ (Categories)
            </h3>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all ${
                  selectedCategory === 'All'
                    ? 'bg-[#5A5A40] text-white'
                    : 'bg-white border border-[#E0E0D5] text-[#70706B] hover:text-[#2D2D2A]'
                }`}
              >
                ทั้งหมด
              </button>
              {categoriesList.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(selectedCategory === cat ? 'All' : cat)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#5A5A40] text-white'
                      : 'bg-white border border-[#E0E0D5] text-[#70706B] hover:text-[#2D2D2A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Location Filters */}
        {locationsList.length > 0 && (
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A1A19A] mb-3">
              สถานที่จัดเก็บ (Locations)
            </h3>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedLocation('All')}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                  selectedLocation === 'All' ? 'bg-white font-semibold text-[#2D2D2A]' : 'text-[#70706B] hover:bg-white/50'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#A1A19A]" />
                  <span>ทุกโซนจัดเก็บ</span>
                </span>
              </button>
              {locationsList.map((loc) => (
                <button
                  key={loc}
                  onClick={() => setSelectedLocation(selectedLocation === loc ? 'All' : loc)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                    selectedLocation === loc ? 'bg-white font-semibold text-[#2D2D2A]' : 'text-[#70706B] hover:bg-white/50'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#8DA08A]" />
                    <span>{loc}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Collection Health Progress Card */}
        <div>
          <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A1A19A] mb-3">
            ดัชนีสุขภาพพืช (Collection Health)
          </h3>
          <div className="p-5 rounded-3xl bg-white border border-[#E0E0D5] relative overflow-hidden shadow-2xs">
            <div className="relative z-10">
              <div className="serif text-4xl italic mb-1 text-[#2D2D2A]">
                {stats.optimalPercentage}%
              </div>
              <div className="text-[11px] uppercase tracking-wider font-semibold text-[#70706B] mb-3">
                สภาวะการเจริญเติบโตที่เหมาะสม
              </div>
              <div className="w-full bg-[#F0F0EB] h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-[#8DA08A] h-full transition-all duration-500 rounded-full"
                  style={{ width: `${stats.optimalPercentage}%` }}
                ></div>
              </div>
            </div>
            <div className="absolute bottom-0 right-0 w-20 h-20 bg-[#8DA08A] opacity-15 rounded-tl-full pointer-events-none"></div>
          </div>
        </div>
      </div>

      {/* Sidebar Footer CTA */}
      <div className="mt-8 p-4 rounded-2xl bg-[#5A5A40] text-white flex flex-col items-center gap-3 text-center shadow-xs">
        <p className="text-xs font-light opacity-90">
          พบสเปซิเมนพรรณไม้ใหม่ในโรงเรือน?
        </p>
        <button
          onClick={openAddModal}
          className="w-full py-2.5 bg-white text-[#5A5A40] rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#FAF9F6] transition-colors flex items-center justify-center gap-1.5 shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>+ เพิ่มรายการพืช</span>
        </button>
      </div>
    </aside>
  );
};
