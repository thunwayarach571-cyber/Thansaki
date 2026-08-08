import React from 'react';
import { useInventory } from '../context/InventoryContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useInventory();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        const isError = toast.type === 'error';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between p-4 rounded-2xl shadow-lg border transition-all duration-300 animate-in fade-in slide-in-from-bottom-2 ${
              isSuccess
                ? 'bg-[#FAF9F6] border-[#8DA08A] text-[#2D2D2A]'
                : isError
                ? 'bg-[#FAF9F6] border-[#D27D56] text-[#2D2D2A]'
                : 'bg-[#FAF9F6] border-[#E0E0D5] text-[#2D2D2A]'
            }`}
          >
            <div className="flex items-center gap-3">
              {isSuccess && <CheckCircle2 className="w-5 h-5 text-[#8DA08A] shrink-0" />}
              {isError && <AlertCircle className="w-5 h-5 text-[#D27D56] shrink-0" />}
              {!isSuccess && !isError && <Info className="w-5 h-5 text-[#5A5A40] shrink-0" />}
              <p className="text-xs sm:text-sm font-medium">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-full text-[#A1A19A] hover:text-[#2D2D2A] hover:bg-[#E0E0D5]/50 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
