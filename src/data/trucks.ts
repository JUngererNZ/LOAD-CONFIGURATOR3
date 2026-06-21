import { Truck } from '../types/truck';

export const DEFAULT_TRUCKS: Truck[] = [
  {
    id: 'truck-8-9t',
    name: '8-9T',
    maxWeight: 9,
    bedLength: 4.2,
    bedWidth: 2.1,
    bedHeight: 2.2,
    type: 'rigid',
    axles: 2,
    description: 'Panel van, curtain-side, or drop-side for general freight'
  },
  {
    id: 'truck-10-14t',
    name: '10-14T',
    maxWeight: 14,
    bedLength: 6.0,
    bedWidth: 2.3,
    bedHeight: 2.5,
    type: 'rigid',
    axles: 2,
    description: 'Rigid Heavy Vehicles (RHVs) with dual rear axles'
  },
  {
    id: 'truck-24-26t',
    name: '24-26T',
    maxWeight: 26,
    bedLength: 7.8,
    bedWidth: 2.4,
    bedHeight: 2.6,
    type: 'rigid',
    axles: 3,
    description: 'Multi-axle rigid trucks with drawbar trailers'
  },
  {
    id: 'truck-34t',
    name: '34T',
    maxWeight: 34,
    bedLength: 13.5,
    bedWidth: 2.5,
    bedHeight: 2.7,
    type: 'semi',
    axles: 3,
    description: 'Semi-trailer rigs for long-haul transport'
  },
  {
    id: 'truck-superlink',
    name: '56T Superlink',
    maxWeight: 56,
    bedLength: 18.0,
    bedWidth: 2.5,
    bedHeight: 2.7,
    type: 'superlink',
    axles: 6,
    description: 'Two coupled semi-trailers for bulk transport'
  }
];