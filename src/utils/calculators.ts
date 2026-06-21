/**
 * Calculate total weight of items
 */
export function calculateTotalWeight(items: CargoItem[]): number {
  return items.reduce((sum, item) => sum + item.weight, 0);
}

/**
 * Calculate total floor area
 */
export function calculateTotalArea(items: CargoItem[]): number {
  return items.reduce((sum, item) => sum + (item.length * item.width), 0);
}

/**
 * Calculate total volume
 */
export function calculateTotalVolume(items: CargoItem[]): number {
  return items.reduce((sum, item) => sum + (item.length * item.width * item.height), 0);
}

/**
 * Calculate utilization percentage
 */
export function calculateUtilization(current: number, max: number): number {
  return Math.min((current / max) * 100, 100);
}