import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { AlertTriangle, Loader2, X } from 'lucide-react';

export const DeleteConfirmModal: React.FC = () => {
  const { deletingItem, closeDeleteModal, deleteItem } = useInventory();
  const [isDeleting, setIsDeleting] = useState(false);

  if (!deletingItem) return null;

  const handleDelete = async () => {
    setIsDeleting(true);
    await deleteItem(deletingItem.id);
    setIsDeleting(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#FAF9F6] border border-[#E0E0D5] rounded-[28px] w-full max-w-md overflow-hidden shadow-2xl p-6 sm:p-8 animate-in zoom-in-95">
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-full bg-[#D27D56]/15 flex items-center justify-center text-[#D27D56]">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <button
            onClick={closeDeleteModal}
            className="p-1 rounded-full text-[#A1A19A] hover:text-[#2D2D2A]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h3 className="serif text-2xl font-medium italic text-[#2D2D2A] mb-2">
          ยืนยันการลบสเปซิเมน
        </h3>
        <p className="text-xs text-[#70706B] leading-relaxed mb-6">
          คุณต้องการลบสเปซิเมน <strong className="text-[#2D2D2A]">"{deletingItem.name}"</strong> ({deletingItem.location}) ออกจากระบบใช่หรือไม่? ข้อมูลนี้จะถูกลบออกจาก Local Storage
        </p>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={closeDeleteModal}
            disabled={isDeleting}
            className="px-5 py-2.5 rounded-full border border-[#E0E0D5] bg-white text-xs font-semibold text-[#70706B] hover:text-[#2D2D2A] transition-colors"
          >
            ยกเลิก
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="px-6 py-2.5 rounded-full bg-[#D27D56] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#c26c45] transition-all shadow-xs flex items-center gap-2"
          >
            {isDeleting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>กำลังลบ...</span>
              </>
            ) : (
              <span>ลบรายการนี้</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
