export interface CargoItem {
  id: string;                    // Unique identifier
  baOrder: string;               // BA Order number (e.g., BA3073)
  model: string;                 // Model name (e.g., DE88GC)
  length: number;                // Length in meters (L)
  width: number;                 // Width in meters (W)
  height: number;                // Height in meters (H)
  weight: number;                // Weight in tons (T)
  isSelected?: boolean;          // UI selection state
  isRotated?: boolean;           // If item should be rotated 90°
  notes?: string;                // Additional notes
}

export interface CargoGroup {
  id: string;
  name: string;
  items: CargoItem[];
  createdAt: Date;
}