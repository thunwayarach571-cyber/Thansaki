import React from 'react';
import { useInventory } from '../context/InventoryContext';
import { Specimen, SpecimenStatus } from '../types/inventory';
import { Pencil, Trash2, Droplets, MapPin, AlertCircle, Hash } from 'lucide-react';

export const GridCards: React.FC = () => {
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
    if (diffHours < 24) return `${diffHours} ชม. ที่แล้ว`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return 'เมื่อวานนี้';
    if (diffDays < 7) return `${diffDays} วันที่แล้ว`;
    return date.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
  };

  const getStatusTag = (status: SpecimenStatus) => {
    switch (status) {
      case 'Healthy':
        return (
          <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[#5A5A40] text-[10px] font-bold uppercase tracking-wider shadow-2xs border border-[#8DA08A]/30">
            Healthy
          </span>
        );
      case 'Needs Water':
        return (
          <span className="px-3 py-1 rounded-full bg-[#D27D56] text-white text-[10px] font-bold uppercase tracking-wider shadow-xs animate-pulse">
            Needs Water
          </span>
        );
      case 'Low Light':
        return (
          <span className="px-3 py-1 rounded-full bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider shadow-xs">
            Low Light
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[#70706B] text-[10px] font-bold uppercase tracking-wider">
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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredItems.map((item) => {
        return (
          <div
            key={item.id}
            className="bg-white rounded-[24px] border border-[#E0E0D5] shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col group"
          >
            {/* Card Header Image */}
            <div className="h-48 w-full bg-[#E0E0D5]/40 relative overflow-hidden">
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&q=80&w=400';
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#5A5A40]/10 text-[#5A5A40] serif text-4xl italic">
                  {item.name.charAt(0)}
                </div>
              )}

              {/* Status Badge Tag Overlay */}
              <div className="absolute top-3 left-3">
                {getStatusTag(item.status)}
              </div>

              {/* Location Badge Overlay */}
              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[11px] font-medium flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#8DA08A]" />
                <span>{item.location}</span>
              </div>

              {/* Quantity Overlay */}
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#2D2D2A] text-xs font-mono font-bold flex items-center gap-1 shadow-xs">
                <Hash className="w-3 h-3 text-[#5A5A40]" />
                <span>{item.quantity}</span>
              </div>
            </div>

            {/* Card Content Body */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="serif text-xl font-medium italic text-[#2D2D2A] leading-tight">
                    {item.name}
                  </h3>
                </div>
                {item.commonName && (
                  <p className="text-xs text-[#70706B] mt-0.5">{item.commonName}</p>
                )}

                <div className="mt-3 flex items-center justify-between text-xs text-[#70706B] pt-2 border-t border-[#F0F0EB]">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FAF9F6] border border-[#E0E0D5] text-[10px] font-medium text-[#2D2D2A]">
                    {item.category}
                  </span>
                  <span className="text-[11px]">
                    รดน้ำล่าสุด: <strong>{formatLastWatered(item.lastWatered)}</strong>
                  </span>
                </div>

                {item.notes && (
                  <p className="text-xs text-[#70706B] mt-3 line-clamp-2 bg-[#FAF9F6] p-2.5 rounded-xl border border-[#E0E0D5]/50 italic">
                    "{item.notes}"
                  </p>
                )}
              </div>

              {/* Card Actions Footer */}
              <div className="pt-3 border-t border-[#F0F0EB] flex items-center justify-between">
                <button
                  onClick={() => quickWaterItem(item.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#8DA08A]/15 text-[#5A5A40] text-xs font-semibold hover:bg-[#8DA08A] hover:text-white transition-colors"
                >
                  <Droplets className="w-3.5 h-3.5" />
                  <span>รดน้ำแล้ว</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEditModal(item)}
                    className="w-8 h-8 rounded-full border border-[#E0E0D5] flex items-center justify-center text-[#5A5A40] hover:bg-[#5A5A40] hover:text-white transition-colors"
                    title="แก้ไข"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => openDeleteModal(item)}
                    className="w-8 h-8 rounded-full border border-[#E0E0D5] flex items-center justify-center text-[#D27D56] hover:bg-[#D27D56] hover:text-white transition-colors"
                    title="ลบ"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
