import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { Sprout, Download, RotateCcw, Plus, Menu, X, FileSpreadsheet, FileCode } from 'lucide-react';

export const Header: React.FC = () => {
  const { 
    stats, 
    openAddModal, 
    exportCSV, 
    exportJSON, 
    resetToDefault 
  } = useInventory();

  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="h-16 sm:h-20 border-b border-[#E0E0D5] flex items-center justify-between px-4 sm:px-8 lg:px-10 bg-white z-20 shrink-0 sticky top-0">
      {/* Brand & Logo */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#5A5A40] flex items-center justify-center shadow-xs">
          <Sprout className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="serif text-xl sm:text-2xl lg:text-3xl font-medium italic tracking-wide text-[#2D2D2A]">
            Verdant Inventory
          </h1>
          <p className="text-[10px] sm:text-xs text-[#70706B] hidden sm:block">
            ระบบจัดการคลังสเปซิเมนและพรรณไม้ (Natural Tones)
          </p>
        </div>
      </div>

      {/* Desktop Navigation & Actions */}
      <div className="hidden md:flex items-center gap-6">
        {/* Quick Health Indicator Pill */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAF9F6] border border-[#E0E0D5] text-xs font-medium text-[#70706B]">
          <span className="w-2 h-2 rounded-full bg-[#8DA08A]"></span>
          <span>ความสมบูรณ์โดยรวม: <strong className="text-[#2D2D2A]">{stats.optimalPercentage}%</strong></span>
          <span className="opacity-30">|</span>
          <span>ทั้งหมด <strong>{stats.totalCount}</strong> รายการ</span>
        </div>

        {/* Action Buttons */}
        <div className="relative">
          <button
            onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#E0E0D5] bg-white text-xs font-medium text-[#2D2D2A] hover:bg-[#FAF9F6] transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[#5A5A40]" />
            <span>ส่งออกข้อมูล</span>
          </button>

          {isExportMenuOpen && (
            <div 
              className="absolute right-0 mt-2 w-48 bg-white border border-[#E0E0D5] rounded-2xl shadow-lg py-2 z-30 animate-in fade-in zoom-in-95"
              onMouseLeave={() => setIsExportMenuOpen(false)}
            >
              <button
                onClick={() => {
                  exportCSV();
                  setIsExportMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-xs text-[#2D2D2A] hover:bg-[#FAF9F6] flex items-center gap-2"
              >
                <FileSpreadsheet className="w-4 h-4 text-[#8DA08A]" />
                <span>ส่งออกไฟล์ CSV</span>
              </button>
              <button
                onClick={() => {
                  exportJSON();
                  setIsExportMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-xs text-[#2D2D2A] hover:bg-[#FAF9F6] flex items-center gap-2"
              >
                <FileCode className="w-4 h-4 text-[#5A5A40]" />
                <span>สำรองข้อมูล JSON</span>
              </button>
            </div>
          )}
        </div>

        <button
          onClick={resetToDefault}
          title="รีเซ็ตเป็นข้อมูลตัวอย่างเริ่มต้น"
          className="p-2 rounded-full border border-[#E0E0D5] bg-white text-[#70706B] hover:text-[#2D2D2A] hover:bg-[#FAF9F6] transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#5A5A40] text-white text-xs font-bold tracking-wider hover:bg-[#4a4a34] transition-all shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>เพิ่มพรรณไม้</span>
        </button>
      </div>

      {/* Mobile Toggle Button */}
      <div className="flex items-center gap-2 md:hidden">
        <button
          onClick={openAddModal}
          className="p-2 rounded-full bg-[#5A5A40] text-white"
        >
          <Plus className="w-5 h-5" />
        </button>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-full border border-[#E0E0D5] text-[#2D2D2A]"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-white border-b border-[#E0E0D5] p-4 flex flex-col gap-3 md:hidden shadow-md z-30">
          <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E0E0D5] text-xs">
            <p className="text-[#70706B]">สุขภาพคลังพืช: <strong className="text-[#2D2D2A]">{stats.optimalPercentage}%</strong></p>
            <p className="text-[#70706B]">ทั้งหมด: <strong className="text-[#2D2D2A]">{stats.totalCount} รายการ</strong></p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                exportCSV();
                setIsMobileMenuOpen(false);
              }}
              className="p-2.5 rounded-xl border border-[#E0E0D5] text-xs font-medium flex items-center justify-center gap-1.5"
            >
              <FileSpreadsheet className="w-4 h-4 text-[#8DA08A]" />
              <span>ส่งออก CSV</span>
            </button>
            <button
              onClick={() => {
                resetToDefault();
                setIsMobileMenuOpen(false);
              }}
              className="p-2.5 rounded-xl border border-[#E0E0D5] text-xs font-medium flex items-center justify-center gap-1.5 text-[#70706B]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>รีเซ็ตตัวอย่าง</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
