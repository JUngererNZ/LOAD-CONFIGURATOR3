import { CargoItem } from '../types/cargo';
import { Truck } from '../types/truck';
import { LoadPlan, LoadPlanResult } from '../types/loadPlan';

/**
 * Finds the best truck for the given items
 * @param items - List of cargo items
 * @param trucks - Available trucks
 * @returns The best truck or null if none fit
 */
export function findBestTruck(items: CargoItem[], trucks: Truck[]): Truck | null {
  const totalWeight = items.reduce((sum, i) => sum + i.weight, 0);
  const totalArea = items.reduce((sum, i) => sum + (i.length * i.width), 0);
  const maxHeight = Math.max(...items.map(i => i.height));

  return trucks.find(truck => 
    truck.maxWeight >= totalWeight &&
    (truck.bedLength * truck.bedWidth) >= totalArea &&
    truck.bedHeight >= maxHeight
  ) || null;
}

/**
 * Max Fill algorithm - selects the optimal combination of items
 * @param items - All available items
 * @param truck - The truck to fill
 * @returns Best load configuration
 */
export function maxFillMode(items: CargoItem[], truck: Truck): LoadPlan {
  // Sort by weight descending (heaviest first)
  const sorted = [...items].sort((a, b) => b.weight - a.weight);
  
  let loaded: CargoItem[] = [];
  let currentWeight = 0;
  let currentArea = 0;
  const bedArea = truck.bedLength * truck.bedWidth;

  for (const item of sorted) {
    const itemArea = item.length * item.width;
    if (currentWeight + item.weight <= truck.maxWeight &&
        currentArea + itemArea <= bedArea) {
      loaded.push(item);
      currentWeight += item.weight;
      currentArea += itemArea;
    }
  }

  return {
    id: generateId(),
    truck,
    items: loaded,
    skippedItems: items.filter(item => !loaded.includes(item)),
    totalWeight: currentWeight,
    totalArea: currentArea,
    totalVolume: loaded.reduce((sum, i) => sum + (i.length * i.width * i.height), 0),
    utilization: (currentWeight / truck.maxWeight) * 100,
    areaUtilization: (currentArea / bedArea) * 100,
    createdAt: new Date(),
    createdBy: 'system'
  };
}

/**
 * Optimize by weight density (weight per m²)
 */
export function optimizeByWeight(items: CargoItem[], truck: Truck): LoadPlan {
  const sorted = [...items].sort((a, b) => {
    const densityA = a.weight / (a.length * a.width);
    const densityB = b.weight / (b.length * b.width);
    return densityB - densityA;
  });

  // Similar logic to maxFillMode but with different sorting
  // ...
  return loadPlan;
}