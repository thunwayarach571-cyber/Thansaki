import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { 
  Specimen, 
  SpecimenStatus, 
  SortField, 
  SortOrder, 
  ViewMode, 
  InventoryStats 
} from '../types/inventory';
import { initialSpecimens } from '../data/initialData';

const LOCAL_STORAGE_KEY = 'verdant_inventory_specimens_v2';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface InventoryContextType {
  // Data State
  items: Specimen[];
  filteredItems: Specimen[];
  stats: InventoryStats;
  isLoading: boolean;
  error: string | null;

  // Search & Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedStatus: string;
  setSelectedStatus: (status: string) => void;
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  
  // Sort & View
  sortBy: SortField;
  setSortBy: (field: SortField) => void;
  sortOrder: SortOrder;
  setSortOrder: (order: SortOrder) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;

  // Categories & Locations lists
  categoriesList: string[];
  locationsList: string[];

  // Modals & UI States
  isModalOpen: boolean;
  editingItem: Specimen | null;
  openAddModal: () => void;
  openEditModal: (item: Specimen) => void;
  closeModal: () => void;

  deletingItem: Specimen | null;
  openDeleteModal: (item: Specimen) => void;
  closeDeleteModal: () => void;

  // CRUD Actions
  addItem: (data: Omit<Specimen, 'id' | 'createdAt' | 'updatedAt'>) => Promise<boolean>;
  updateItem: (id: string, data: Partial<Omit<Specimen, 'id' | 'createdAt' | 'updatedAt'>>) => Promise<boolean>;
  deleteItem: (id: string) => Promise<boolean>;
  quickWaterItem: (id: string) => void;

  // Data Export / Reset
  exportCSV: () => void;
  exportJSON: () => void;
  importJSON: (jsonString: string) => boolean;
  resetToDefault: () => void;

  // Toast
  toasts: Toast[];
  removeToast: (id: string) => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export const InventoryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<Specimen[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');

  // Sorting & View Mode
  const [sortBy, setSortBy] = useState<SortField>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [viewMode, setViewMode] = useState<ViewMode>('table');

  // Modals
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<Specimen | null>(null);
  const [deletingItem, setDeletingItem] = useState<Specimen | null>(null);

  // Toast notifications
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Load initial data from LocalStorage
  useEffect(() => {
    try {
      setIsLoading(true);
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setItems(parsed);
        } else {
          setItems(initialSpecimens);
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialSpecimens));
        }
      } else {
        setItems(initialSpecimens);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialSpecimens));
      }
    } catch (err) {
      console.error('Failed to parse LocalStorage data:', err);
      setError('ไม่สามารถโหลดข้อมูลจาก LocalStorage ได้ ระบบจะใช้ข้อมูลเริ่มต้นแทน');
      setItems(initialSpecimens);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save to LocalStorage on item change
  const saveItemsToStorage = (updatedItems: Specimen[]) => {
    try {
      setItems(updatedItems);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedItems));
    } catch (err) {
      console.error('Failed to save to LocalStorage:', err);
      showToast('เกิดข้อผิดพลาดในการบันทึกข้อมูลลงดิสก์', 'error');
    }
  };

  // Derive unique categories and locations
  const categoriesList = useMemo(() => {
    const set = new Set<string>();
    items.forEach((item) => {
      if (item.category) set.add(item.category);
    });
    return Array.from(set).sort();
  }, [items]);

  const locationsList = useMemo(() => {
    const set = new Set<string>();
    items.forEach((item) => {
      if (item.location) set.add(item.location);
    });
    return Array.from(set).sort();
  }, [items]);

  // Derived filtered & sorted items
  const filteredItems = useMemo(() => {
    return items
      .filter((item) => {
        // Search query check
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
          !q ||
          item.name.toLowerCase().includes(q) ||
          (item.commonName && item.commonName.toLowerCase().includes(q)) ||
          item.location.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          (item.notes && item.notes.toLowerCase().includes(q));

        // Category filter
        const matchesCat =
          selectedCategory === 'All' || item.category === selectedCategory;

        // Status filter
        const matchesStatus =
          selectedStatus === 'All' || item.status === selectedStatus;

        // Location filter
        const matchesLocation =
          selectedLocation === 'All' || item.location === selectedLocation;

        return matchesSearch && matchesCat && matchesStatus && matchesLocation;
      })
      .sort((a, b) => {
        let valA: any = a[sortBy] ?? '';
        let valB: any = b[sortBy] ?? '';

        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();

        if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
        if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
  }, [
    items,
    searchQuery,
    selectedCategory,
    selectedStatus,
    selectedLocation,
    sortBy,
    sortOrder,
  ]);

  // Inventory Stats calculation
  const stats = useMemo<InventoryStats>(() => {
    const totalCount = items.length;
    const healthyCount = items.filter((i) => i.status === 'Healthy').length;
    const needsWaterCount = items.filter((i) => i.status === 'Needs Water').length;
    const lowLightCount = items.filter((i) => i.status === 'Low Light').length;
    const optimalPercentage =
      totalCount > 0 ? Math.round((healthyCount / totalCount) * 100) : 100;

    return {
      totalCount,
      healthyCount,
      needsWaterCount,
      lowLightCount,
      optimalPercentage,
    };
  }, [items]);

  // Modal handlers
  const openAddModal = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: Specimen) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const openDeleteModal = (item: Specimen) => {
    setDeletingItem(item);
  };

  const closeDeleteModal = () => {
    setDeletingItem(null);
  };

  // CRUD Implementations
  const addItem = async (data: Omit<Specimen, 'id' | 'createdAt' | 'updatedAt'>): Promise<boolean> => {
    try {
      const now = new Date().toISOString();
      const newItem: Specimen = {
        ...data,
        id: 'specimen-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 5),
        createdAt: now,
        updatedAt: now,
      };

      const updated = [newItem, ...items];
      saveItemsToStorage(updated);
      showToast(`เพิ่ม "${newItem.name}" เข้าสู่คลังเรียบร้อยแล้ว`, 'success');
      closeModal();
      return true;
    } catch (err) {
      showToast('ไม่สามารถเพิ่มข้อมูลได้ กรุณาลองใหม่อีกครั้ง', 'error');
      return false;
    }
  };

  const updateItem = async (
    id: string,
    data: Partial<Omit<Specimen, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<boolean> => {
    try {
      const updated = items.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            ...data,
            updatedAt: new Date().toISOString(),
          };
        }
        return item;
      });

      saveItemsToStorage(updated);
      showToast('อัปเดตข้อมูลพรรณไม้เรียบร้อยแล้ว', 'success');
      closeModal();
      return true;
    } catch (err) {
      showToast('ไม่สามารถอัปเดตข้อมูลได้', 'error');
      return false;
    }
  };

  const deleteItem = async (id: string): Promise<boolean> => {
    try {
      const target = items.find((i) => i.id === id);
      const updated = items.filter((item) => item.id !== id);
      saveItemsToStorage(updated);
      showToast(`ลบ "${target?.name || 'รายการ'}" ออกจากคลังเรียบร้อยแล้ว`, 'info');
      closeDeleteModal();
      return true;
    } catch (err) {
      showToast('ไม่สามารถลบรายการได้', 'error');
      return false;
    }
  };

  const quickWaterItem = (id: string) => {
    const now = new Date().toISOString();
    const updated = items.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          lastWatered: now,
          status: 'Healthy' as SpecimenStatus,
          updatedAt: now,
        };
      }
      return item;
    });

    saveItemsToStorage(updated);
    const target = items.find((i) => i.id === id);
    showToast(`รดน้ำต้นไม้ "${target?.name}" เรียบร้อยแล้ว 💧`, 'success');
  };

  // Export CSV
  const exportCSV = () => {
    if (items.length === 0) {
      showToast('ไม่มีข้อมูลสำหรับส่งออก CSV', 'error');
      return;
    }

    const headers = ['ID', 'Name', 'Common Name', 'Category', 'Location', 'Status', 'Quantity', 'Last Watered', 'Notes'];
    const rows = items.map((item) => [
      item.id,
      `"${item.name.replace(/"/g, '""')}"`,
      `"${(item.commonName || '').replace(/"/g, '""')}"`,
      `"${item.category}"`,
      `"${item.location}"`,
      `"${item.status}"`,
      item.quantity,
      `"${item.lastWatered}"`,
      `"${(item.notes || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `verdant_inventory_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('ส่งออกไฟล์ CSV สำเร็จแล้ว', 'success');
  };

  // Export JSON
  const exportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(items, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `verdant_inventory_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('ส่งออกไฟล์ JSON สำเร็จแล้ว', 'success');
  };

  // Import JSON
  const importJSON = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (Array.isArray(parsed) && parsed.length > 0) {
        saveItemsToStorage(parsed);
        showToast(`นำเข้าข้อมูลสำเร็จจำนวน ${parsed.length} รายการ`, 'success');
        return true;
      } else {
        throw new Error('รูปแบบข้อมูลในไฟล์ JSON ไม่ถูกต้อง');
      }
    } catch (err: any) {
      showToast(`นำเข้าไฟล์ล้มเหลว: ${err.message || 'โครงสร้างไฟล์ไม่ถูกต้อง'}`, 'error');
      return false;
    }
  };

  // Reset to Default Sample Data
  const resetToDefault = () => {
    saveItemsToStorage(initialSpecimens);
    setSelectedCategory('All');
    setSelectedStatus('All');
    setSelectedLocation('All');
    setSearchQuery('');
    showToast('รีเซ็ตข้อมูลตัวอย่างเรียบร้อยแล้ว', 'info');
  };

  return (
    <InventoryContext.Provider
      value={{
        items,
        filteredItems,
        stats,
        isLoading,
        error,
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
        categoriesList,
        locationsList,
        isModalOpen,
        editingItem,
        openAddModal,
        openEditModal,
        closeModal,
        deletingItem,
        openDeleteModal,
        closeDeleteModal,
        addItem,
        updateItem,
        deleteItem,
        quickWaterItem,
        exportCSV,
        exportJSON,
        importJSON,
        resetToDefault,
        toasts,
        removeToast,
        showToast,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
};
