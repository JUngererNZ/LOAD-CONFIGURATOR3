import { CargoItem } from './cargo';
import { Truck } from './truck';

export interface LoadPlan {
  id: string;
  truck: Truck;
  items: CargoItem[];
  skippedItems: CargoItem[];
  totalWeight: number;
  totalArea: number;
  totalVolume: number;
  utilization: number;           // Percentage (0-100)
  areaUtilization: number;       // Floor area usage %
  createdAt: Date;
  createdBy: string;
  segments?: TruckSegment[];     // For Superlink
}

export interface LoadPlanResult {
  success: boolean;
  plan?: LoadPlan;
  error?: string;
  alternatives?: LoadPlan[];    // Other viable configurations
}