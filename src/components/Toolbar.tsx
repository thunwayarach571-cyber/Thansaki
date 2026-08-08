import React from 'react';
import { useInventory } from '../context/InventoryContext';
import { Search, LayoutGrid, LayoutList, ArrowUpDown, X, Filter } from 'lucide-react';
import { SortField, ViewMode } from '../types/inventory';

export const Toolbar: React.FC = () => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedStatus,
    setSelectedStatus,
    selectedLocation,
    setSelectedLocation,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    viewMode,
    setViewMode,
    filteredItems,
    stats,
  } = useInventory();

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value as SortField);
  };

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  const hasActiveFilters = 
    searchQuery !== '' || 
    selectedCategory !== 'All' || 
    selectedStatus !== 'All' || 
    selectedLocation !== 'All';

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedStatus('All');
    setSelectedLocation('All');
  };

  return (
    <div className="space-y-4 mb-6">
      {/* Primary Section Title & Quick Info */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="serif text-3xl sm:text-4xl italic text-[#2D2D2A]">
            {selectedLocation === 'All' ? 'Greenhouse & Specimen Collection' : `Zone: ${selectedLocation}`}
          </h2>
          <p className="text-xs sm:text-sm text-[#70706B] mt-1">
            กำลังจัดการ <strong className="text-[#2D2D2A]">{filteredItems.length}</strong> จาก {stats.totalCount} สเปซิเมนใน Local Storage
          </p>
        </div>

        {/* Search Bar & View Mode Toggle */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Bar */}
          <div className="relative flex-1 sm:flex-initial">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาพรรณไม้, สถานที่, หมวดหมู่..."
              className="w-full sm:w-64 lg:w-72 pl-10 pr-9 py-2 rounded-full border border-[#E0E0D5] bg-white text-xs sm:text-sm outline-none focus:border-[#5A5A40] transition-colors shadow-2xs"
            />
            <div className="absolute left-3.5 top-2.5 text-[#A1A19A] pointer-events-none">
              <Search className="w-4 h-4" />
            </div>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-[#A1A19A] hover:text-[#2D2D2A]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center p-1 rounded-full border border-[#E0E0D5] bg-white">
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-full text-xs font-medium transition-all ${
                viewMode === 'table'
                  ? 'bg-[#5A5A40] text-white shadow-xs'
                  : 'text-[#70706B] hover:text-[#2D2D2A]'
              }`}
              title="มุมมองตาราง (Table View)"
            >
              <LayoutList className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-full text-xs font-medium transition-all ${
                viewMode === 'grid'
                  ? 'bg-[#5A5A40] text-white shadow-xs'
                  : 'text-[#70706B] hover:text-[#2D2D2A]'
              }`}
              title="มุมมองการ์ด (Grid View)"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Filter Chips & Sorting Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E0E0D5]/60">
        <div className="flex flex-wrap items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D27D56]/10 text-[#D27D56] text-xs font-medium hover:bg-[#D27D56]/20 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span>ล้างตัวกรองทั้งหมด</span>
            </button>
          )}

          {selectedStatus !== 'All' && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FAF9F6] border border-[#E0E0D5] text-xs text-[#2D2D2A]">
              สถานะ: <strong>{selectedStatus}</strong>
              <button onClick={() => setSelectedStatus('All')} className="hover:text-red-500 ml-1">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedCategory !== 'All' && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FAF9F6] border border-[#E0E0D5] text-xs text-[#2D2D2A]">
              หมวดหมู่: <strong>{selectedCategory}</strong>
              <button onClick={() => setSelectedCategory('All')} className="hover:text-red-500 ml-1">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedLocation !== 'All' && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FAF9F6] border border-[#E0E0D5] text-xs text-[#2D2D2A]">
              โซน: <strong>{selectedLocation}</strong>
              <button onClick={() => setSelectedLocation('All')} className="hover:text-red-500 ml-1">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2 ml-auto">
          <span className="text-xs text-[#70706B] hidden sm:inline">เรียงลำดับ:</span>
          <select
            value={sortBy}
            onChange={handleSortChange}
            className="px-3 py-1.5 rounded-full border border-[#E0E0D5] bg-white text-xs font-medium text-[#2D2D2A] outline-none cursor-pointer focus:border-[#5A5A40]"
          >
            <option value="name">ชื่อพืช (Name)</option>
            <option value="lastWatered">วันที่รดน้ำล่าสุด</option>
            <option value="category">หมวดหมู่</option>
            <option value="quantity">จำนวนในคลัง</option>
            <option value="status">สถานะสุขภาพ</option>
          </select>
          <button
            onClick={toggleSortOrder}
            title={`เรียงจาก ${sortOrder === 'asc' ? 'น้อยไปมาก (A-Z)' : 'มากไปน้อย (Z-A)'}`}
            className="p-1.5 rounded-full border border-[#E0E0D5] bg-white text-[#70706B] hover:text-[#2D2D2A] transition-colors"
          >
            <ArrowUpDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
