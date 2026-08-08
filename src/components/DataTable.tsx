import React from 'react';
import { useInventory } from '../context/InventoryContext';
import { Specimen, SpecimenStatus } from '../types/inventory';
import { Pencil, Trash2, Droplets, MapPin, AlertCircle, Sparkles } from 'lucide-react';

export const DataTable: React.FC = () => {
  const {
    filteredItems,
    openEditModal,
    openDeleteModal,
    quickWaterItem,
    openAddModal,
  } = useInventory();

  // Helper function to format relative or absolute date
  const formatLastWatered = (isoString: string) => {
    if (!isoString) return 'ยังไม่ได้บันทึก';
    const date = new Date(isoString);
    const now = new Date();
    const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffHours < 1) return 'เมื่อครู่นี้';
    if (diffHours < 24) return `${diffHours} ชั่วโมงที่แล้ว`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return 'เมื่อวานนี้';
    if (diffDays < 7) return `${diffDays} วันที่แล้ว`;
    return date.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
  };

  // Status Badge Styling Helper
  const getStatusBadge = (status: SpecimenStatus) => {
    switch (status) {
      case 'Healthy':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8DA08A]/15 text-[#5A5A40] text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8DA08A]"></span>
            สมบูรณ์ดี (Healthy)
          </span>
        );
      case 'Needs Water':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D27D56]/15 text-[#D27D56] text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D27D56] animate-pulse"></span>
            ต้องรดน้ำ (Needs Water)
          </span>
        );
      case 'Low Light':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            แสงน้อย (Low Light)
          </span>
        );
      case 'Pruning Needed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
            ต้องตัดแต่ง (Pruning Needed)
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F0EB] text-[#70706B] text-[11px] font-medium">
            {status}
          </span>
        );
    }
  };

  if (filteredItems.length === 0) {
    return (
      <div className="bg-white rounded-[32px] border border-[#E0E0D5] p-12 text-center flex flex-col items-center justify-center my-4">
        <div className="w-16 h-16 rounded-full bg-[#FAF9F6] border border-[#E0E0D5] flex items-center justify-center text-[#A1A19A] mb-4">
          <AlertCircle className="w-8 h-8 text-[#5A5A40]" />
        </div>
        <h3 className="serif text-2xl italic text-[#2D2D2A] mb-1">ไม่พบสเปซิเมนพรรณไม้</h3>
        <p className="text-xs text-[#70706B] max-w-sm mb-6">
          ไม่พบรายการที่ตรงกับคำค้นหาหรือตัวกรองที่เลือก ลองเปลี่ยนคำค้นหาหรือเพิ่มสเปซิเมนใหม่เข้าสู่ระบบ
        </p>
        <button
          onClick={openAddModal}
          className="px-5 py-2.5 rounded-full bg-[#5A5A40] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#4a4a34] transition-all shadow-xs"
        >
          + เพิ่มพรรณไม้ใหม่
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[28px] sm:rounded-[32px] border border-[#E0E0D5] shadow-2xs overflow-hidden flex flex-col">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left min-w-[700px]">
          <thead className="bg-[#FAF9F6] border-b border-[#E0E0D5] text-[10px] uppercase tracking-[0.15em] font-bold text-[#A1A19A]">
            <tr>
              <th className="px-6 sm:px-8 py-5">สเปซิเมนพรรณไม้ (Specimen)</th>
              <th className="px-6 py-5">หมวดหมู่ (Category)</th>
              <th className="px-6 py-5">สถานะ (Status)</th>
              <th className="px-6 py-5">รดน้ำล่าสุด (Hydrated)</th>
              <th className="px-6 py-5 text-center">จำนวนในคลัง</th>
              <th className="px-6 py-5 text-right">จัดการ (Action)</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-[#F0F0EB]">
            {filteredItems.map((item) => {
              const isNeedsWater = item.status === 'Needs Water';

              return (
                <tr 
                  key={item.id} 
                  className="hover:bg-[#FAF9F6] transition-colors group"
                >
                  {/* Specimen Info with Thumbnail */}
                  <td className="px-6 sm:px-8 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#E0E0D5]/50 flex-shrink-0 overflow-hidden border border-[#E0E0D5] relative group-hover:scale-105 transition-transform">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              // Fallback on broken image
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&q=80&w=100';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-[#5A5A40]/10 text-[#5A5A40] font-serif text-lg italic">
                            {item.name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-[#2D2D2A] truncate">
                          {item.name}
                        </div>
                        <div className="text-xs text-[#70706B] flex items-center gap-2 mt-0.5">
                          {item.commonName && (
                            <span className="truncate italic">{item.commonName}</span>
                          )}
                          <span className="flex items-center gap-0.5 text-[#A1A19A]">
                            <MapPin className="w-3 h-3 shrink-0" />
                            {item.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#F0F0EB] text-[11px] font-medium text-[#2D2D2A]">
                      {item.category}
                    </span>
                  </td>

                  {/* Status Badge */}
                  <td className="px-6 py-4">
                    {getStatusBadge(item.status)}
                  </td>

                  {/* Last Watered */}
                  <td className="px-6 py-4">
                    <div className={`text-xs font-medium ${isNeedsWater ? 'text-[#D27D56] font-semibold' : 'text-[#70706B]'}`}>
                      {formatLastWatered(item.lastWatered)}
                    </div>
                  </td>

                  {/* Quantity */}
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#FAF9F6] border border-[#E0E0D5] text-xs font-mono font-medium text-[#2D2D2A]">
                      {item.quantity}
                    </span>
                  </td>

                  {/* Action Buttons */}
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end items-center gap-1.5">
                      {/* Quick Water Button */}
                      <button
                        onClick={() => quickWaterItem(item.id)}
                        title="รดน้ำต้นไม้ทันที"
                        className="w-8 h-8 rounded-full border border-[#E0E0D5] flex items-center justify-center text-[#8DA08A] hover:bg-[#8DA08A] hover:text-white transition-colors"
                      >
                        <Droplets className="w-4 h-4" />
                      </button>

                      {/* Edit Button */}
                      <button
                        onClick={() => openEditModal(item)}
                        title="แก้ไขข้อมูล"
                        className="w-8 h-8 rounded-full border border-[#E0E0D5] flex items-center justify-center text-[#5A5A40] hover:bg-[#5A5A40] hover:text-white transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>

                      {/* Delete Button */}
                      <button
                        onClick={() => openDeleteModal(item)}
                        title="ลบรายการ"
                        className="w-8 h-8 rounded-full border border-[#E0E0D5] flex items-center justify-center text-[#D27D56] hover:bg-[#D27D56] hover:text-white transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="p-5 border-t border-[#F0F0EB] bg-[#FAF9F6] flex flex-col sm:flex-row justify-between items-center text-xs text-[#A1A19A] gap-3">
        <p>
          แสดงข้อมูล <strong>{filteredItems.length}</strong> สเปซิเมนจากคลังบันทึกในระบบ
        </p>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-[#E0E0D5] text-[#70706B]">
            <Sparkles className="w-3 h-3 text-[#5A5A40]" />
            <span>Local Storage Sync Active</span>
          </span>
        </div>
      </div>
    </div>
  );
};
