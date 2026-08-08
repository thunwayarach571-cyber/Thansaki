/**
 * Verdant Inventory - Botanical Specimen Management System
 * Natural Tones Aesthetic Design
 */

import React from 'react';
import { InventoryProvider, useInventory } from './context/InventoryContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Toolbar } from './components/Toolbar';
import { DataTable } from './components/DataTable';
import { GridCards } from './components/GridCards';
import { SpecimenModal } from './components/SpecimenModal';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { ToastContainer } from './components/Toast';

const MainContent: React.FC = () => {
  const { viewMode, isLoading } = useInventory();

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#F5F5F0]">
      {/* Top Header */}
      <Header />

      {/* Main Body Layout with Sidebar and Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar Filters */}
        <Sidebar />

        {/* Right Main Dashboard Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col overflow-y-auto">
          {/* Controls & Search Toolbar */}
          <Toolbar />

          {/* Dynamic Content View (Table or Grid Cards) */}
          <div className="flex-1">
            {isLoading ? (
              <div className="flex items-center justify-center h-64 bg-white rounded-[32px] border border-[#E0E0D5]">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-10 h-10 border-2 border-[#8DA08A] border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-xs text-[#70706B] font-medium">กำลังโหลดข้อมูลคลังพืช...</p>
                </div>
              </div>
            ) : viewMode === 'table' ? (
              <DataTable />
            ) : (
              <GridCards />
            )}
          </div>
        </main>
      </div>

      {/* Dialogs and Toasts */}
      <SpecimenModal />
      <DeleteConfirmModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <InventoryProvider>
      <MainContent />
    </InventoryProvider>
  );
}
