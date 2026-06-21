export interface Truck {
  id: string;
  name: string;                  // "8-9T", "10-14T", etc.
  maxWeight: number;             // Tons
  bedLength: number;             // Meters
  bedWidth: number;              // Meters
  bedHeight: number;             // Meters
  type: 'rigid' | 'semi' | 'superlink';
  axles: number;
  imageUrl?: string;              // Truck icon
  description?: string;           // Usage description
}

export interface TruckSegment {
  name: 'front' | 'rear';
  length: number;                // For Superlink: 6m front, 12m rear
  maxWeight: number;             // Per segment limit
  items: CargoItem[];
}