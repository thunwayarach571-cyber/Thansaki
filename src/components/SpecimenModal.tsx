import React, { useState, useEffect } from 'react';
import { useInventory } from '../context/InventoryContext';
import { Specimen, SpecimenStatus, SpecimenCategory } from '../types/inventory';
import { X, Sprout, Image, Loader2, Sparkles, Check } from 'lucide-react';

const CATEGORY_OPTIONS: SpecimenCategory[] = [
  'Tropical / Araceae',
  'Succulent',
  'Marantaceae',
  'Fern',
  'Herb / Useful',
  'Tree / Woody',
];

const PRESET_IMAGES = [
  { label: 'Monstera', url: 'https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&q=80&w=400' },
  { label: 'Snake Plant', url: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=400' },
  { label: 'Fiddle Leaf', url: 'https://images.unsplash.com/photo-1512428813824-f713cb752935?auto=format&fit=crop&q=80&w=400' },
  { label: 'Calathea', url: 'https://images.unsplash.com/photo-1525498128493-380d1990a112?auto=format&fit=crop&q=80&w=400' },
  { label: 'Pothos', url: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=400' },
  { label: 'Fern', url: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&q=80&w=400' },
];

export const SpecimenModal: React.FC = () => {
  const { isModalOpen, editingItem, closeModal, addItem, updateItem } = useInventory();

  const [name, setName] = useState('');
  const [commonName, setCommonName] = useState('');
  const [location, setLocation] = useState('Greenhouse A1');
  const [category, setCategory] = useState<string>('Tropical / Araceae');
  const [customCategory, setCustomCategory] = useState('');
  const [status, setStatus] = useState<SpecimenStatus>('Healthy');
  const [quantity, setQuantity] = useState<number>(1);
  const [lastWatered, setLastWatered] = useState<string>('');
  const [imageUrl, setImageUrl] = useState('');
  const [notes, setNotes] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset or populate form state when modal opens or editingItem changes
  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name || '');
      setCommonName(editingItem.commonName || '');
      setLocation(editingItem.location || 'Greenhouse A1');
      if (CATEGORY_OPTIONS.includes(editingItem.category as SpecimenCategory)) {
        setCategory(editingItem.category);
        setCustomCategory('');
      } else {
        setCategory('Other');
        setCustomCategory(editingItem.category || '');
      }
      setStatus(editingItem.status || 'Healthy');
      setQuantity(editingItem.quantity || 1);
      
      // Format date for datetime-local
      const dateVal = editingItem.lastWatered ? new Date(editingItem.lastWatered) : new Date();
      setLastWatered(dateVal.toISOString().slice(0, 16));
      setImageUrl(editingItem.imageUrl || '');
      setNotes(editingItem.notes || '');
    } else {
      setName('');
      setCommonName('');
      setLocation('Greenhouse A1');
      setCategory('Tropical / Araceae');
      setCustomCategory('');
      setStatus('Healthy');
      setQuantity(1);
      setLastWatered(new Date().toISOString().slice(0, 16));
      setImageUrl(PRESET_IMAGES[0].url);
      setNotes('');
    }
    setErrors({});
  }, [editingItem, isModalOpen]);

  if (!isModalOpen) return null;

  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'กรุณาระบุชื่อพรรณไม้';
    if (!location.trim()) errs.location = 'กรุณาระบุสถานที่จัดเก็บ';
    if (category === 'Other' && !customCategory.trim()) errs.category = 'กรุณาระบุหมวดหมู่';
    if (quantity < 0) errs.quantity = 'จำนวนในคลังต้องไม่ติดลบ';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    const finalCategory = category === 'Other' ? customCategory.trim() : category;
    const finalDate = lastWatered ? new Date(lastWatered).toISOString() : new Date().toISOString();

    const payload = {
      name: name.trim(),
      commonName: commonName.trim(),
      location: location.trim(),
      category: finalCategory,
      status,
      quantity: Number(quantity) || 1,
      lastWatered: finalDate,
      imageUrl: imageUrl.trim(),
      notes: notes.trim(),
    };

    let success = false;
    if (editingItem) {
      success = await updateItem(editingItem.id, payload);
    } else {
      success = await addItem(payload);
    }

    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/40 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#FAF9F6] border border-[#E0E0D5] rounded-[28px] sm:rounded-[32px] w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col my-auto max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-[#E0E0D5] bg-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#5A5A40] flex items-center justify-center text-white">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <h2 className="serif text-2xl font-medium italic text-[#2D2D2A]">
                {editingItem ? 'แก้ไขข้อมูลพรรณไม้ (Edit Specimen)' : 'เพิ่มสเปซิเมนใหม่ (+ Add Specimen)'}
              </h2>
              <p className="text-xs text-[#70706B]">
                {editingItem ? 'อัปเดตข้อมูลและประวัติการดูแลพืช' : 'กรอกรายละเอียดพืชเพื่อบันทึกลงคลัง Local Storage'}
              </p>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="p-2 rounded-full border border-[#E0E0D5] text-[#70706B] hover:text-[#2D2D2A] hover:bg-[#FAF9F6] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Form */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1">
          {/* Name & Common Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#2D2D2A] mb-1.5">
                ชื่อหลักพืช (Scientific/Primary Name) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="เช่น Monstera Deliciosa"
                className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm outline-none transition-colors ${
                  errors.name ? 'border-red-400 bg-red-50/20' : 'border-[#E0E0D5] focus:border-[#5A5A40]'
                }`}
              />
              {errors.name && <p className="text-[11px] text-red-500 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2D2D2A] mb-1.5">
                ชื่อสามัญ/ภาษาไทย (Common Name)
              </label>
              <input
                type="text"
                value={commonName}
                onChange={(e) => setCommonName(e.target.value)}
                placeholder="เช่น มอนสเตอร่า / พลูฉีก"
                className="w-full px-4 py-2.5 rounded-xl border border-[#E0E0D5] bg-white text-sm outline-none focus:border-[#5A5A40] transition-colors"
              />
            </div>
          </div>

          {/* Category & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#2D2D2A] mb-1.5">
                หมวดหมู่ (Category) <span className="text-red-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E0E0D5] bg-white text-sm outline-none focus:border-[#5A5A40] transition-colors"
              >
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
                <option value="Other">กำหนดเอง...</option>
              </select>

              {category === 'Other' && (
                <input
                  type="text"
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="ระบุหมวดหมู่ใหม่"
                  className="w-full mt-2 px-4 py-2 rounded-xl border border-[#E0E0D5] bg-white text-sm outline-none focus:border-[#5A5A40]"
                />
              )}
              {errors.category && <p className="text-[11px] text-red-500 mt-1">{errors.category}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2D2D2A] mb-1.5">
                สถานที่จัดเก็บ / โซน (Location) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="เช่น Room 204, Main Lobby, Terrace"
                className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm outline-none transition-colors ${
                  errors.location ? 'border-red-400 bg-red-50/20' : 'border-[#E0E0D5] focus:border-[#5A5A40]'
                }`}
              />
              {errors.location && <p className="text-[11px] text-red-500 mt-1">{errors.location}</p>}
            </div>
          </div>

          {/* Status & Quantity */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#2D2D2A] mb-1.5">
                สถานะสุขภาพพืช (Health Status)
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['Healthy', 'Needs Water', 'Low Light', 'Pruning Needed'] as SpecimenStatus[]).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatus(st)}
                    className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all text-left flex items-center justify-between ${
                      status === st
                        ? 'bg-[#5A5A40] text-white border-[#5A5A40] shadow-2xs'
                        : 'bg-white border-[#E0E0D5] text-[#70706B] hover:border-[#5A5A40]'
                    }`}
                  >
                    <span>{st}</span>
                    {status === st && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2D2D2A] mb-1.5">
                จำนวนในคลัง (Quantity)
              </label>
              <input
                type="number"
                min="0"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E0E0D5] bg-white text-sm outline-none focus:border-[#5A5A40] font-mono"
              />
            </div>
          </div>

          {/* Last Watered Date & Time */}
          <div>
            <label className="block text-xs font-semibold text-[#2D2D2A] mb-1.5">
              วันที่และเวลารดน้ำล่าสุด (Last Watered)
            </label>
            <input
              type="datetime-local"
              value={lastWatered}
              onChange={(e) => setLastWatered(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E0E0D5] bg-white text-sm outline-none focus:border-[#5A5A40]"
            />
          </div>

          {/* Image URL & Quick Presets */}
          <div>
            <label className="block text-xs font-semibold text-[#2D2D2A] mb-1.5 flex items-center justify-between">
              <span>URL รูปภาพสเปซิเมน (Image URL)</span>
              <span className="text-[10px] text-[#A1A19A] font-normal">เลือกรูปตัวอย่างหรือใส่ลิงก์ภาพเอง</span>
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="flex-1 px-4 py-2 rounded-xl border border-[#E0E0D5] bg-white text-xs outline-none focus:border-[#5A5A40]"
              />
            </div>

            {/* Presets */}
            <div className="flex flex-wrap gap-2">
              {PRESET_IMAGES.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setImageUrl(preset.url)}
                  className={`px-3 py-1 rounded-full text-[11px] border transition-all flex items-center gap-1.5 ${
                    imageUrl === preset.url
                      ? 'bg-[#8DA08A]/20 border-[#8DA08A] text-[#5A5A40] font-semibold'
                      : 'bg-white border-[#E0E0D5] text-[#70706B] hover:bg-[#FAF9F6]'
                  }`}
                >
                  <Image className="w-3 h-3 text-[#8DA08A]" />
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Care Notes */}
          <div>
            <label className="block text-xs font-semibold text-[#2D2D2A] mb-1.5">
              หมายเหตุและคำแนะนำการดูแล (Care Notes)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="ระบุคำแนะนำการดูแล ปริมาณแสง หรือประวัติเฉพาะตัว..."
              className="w-full px-4 py-2.5 rounded-xl border border-[#E0E0D5] bg-white text-sm outline-none focus:border-[#5A5A40] transition-colors resize-none"
            />
          </div>

          {/* Modal Buttons Footer */}
          <div className="pt-4 border-t border-[#E0E0D5] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={closeModal}
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-full border border-[#E0E0D5] bg-white text-xs font-semibold text-[#70706B] hover:text-[#2D2D2A] transition-colors"
            >
              ยกเลิก
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-full bg-[#5A5A40] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#4a4a34] transition-all shadow-xs flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>กำลังบันทึก...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>{editingItem ? 'บันทึกการแก้ไข' : 'บันทึกพรรณไม้'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
