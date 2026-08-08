/**
 * Types for Verdant Inventory - Botanical & Specimen Management System
 */

export type SpecimenStatus = 'Healthy' | 'Needs Water' | 'Low Light' | 'Pruning Needed';

export type SpecimenCategory = 
  | 'Tropical / Araceae'
  | 'Succulent'
  | 'Marantaceae'
  | 'Fern'
  | 'Herb / Useful'
  | 'Tree / Woody';

export interface Specimen {
  id: string;
  name: string;             // ชื่อหลัก (e.g., Monstera Deliciosa)
  commonName?: string;       // ชื่อสามัญ/ภาษาไทย (e.g., มอนสเตอร่า)
  location: string;         // สถานที่จัดเก็บ (e.g., Room 204, Main Lobby)
  category: SpecimenCategory | string;
  status: SpecimenStatus;
  lastWatered: string;      // วันที่รดน้ำล่าสุด (ISO string or YYYY-MM-DD HH:mm)
  quantity: number;         // จำนวนที่มีในคลัง
  notes?: string;           // หมายเหตุเพิ่มเติม
  imageUrl?: string;        // รูปภาพพืช
  createdAt: string;
  updatedAt: string;
}

export type SortField = 'name' | 'lastWatered' | 'category' | 'quantity' | 'status';
export type SortOrder = 'asc' | 'desc';
export type ViewMode = 'table' | 'grid';

export interface InventoryStats {
  totalCount: number;
  healthyCount: number;
  needsWaterCount: number;
  lowLightCount: number;
  optimalPercentage: number;
}
