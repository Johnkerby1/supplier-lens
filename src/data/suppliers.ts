import type { Supplier } from '../types';

// Entirely fictional demo records. null means unknown, not zero.
export const suppliers: Supplier[] = [
  { id: 's1', name: 'Atlas Components', location: 'Miami, FL', category: 'Manufacturing', products: ['Bearings', 'Fasteners'], leadTimeDays: 5, certification: 'ISO 9001', unitPrice: 120, verified: true },
  { id: 's2', name: 'Summit Industrial', location: 'Orlando, FL', category: 'Industrial supplies', products: ['Bearings', 'Safety gloves'], leadTimeDays: 8, certification: 'ISO 9001', unitPrice: 105, verified: true },
  { id: 's3', name: 'Horizon Materials', location: 'Tampa, FL', category: 'Construction', products: ['Steel beams', 'Concrete'], leadTimeDays: null, certification: null, unitPrice: 98, verified: false },
  { id: 's4', name: 'Harbor Fabrication', location: 'Miami, FL', category: 'Manufacturing', products: ['Steel brackets', 'Fasteners'], leadTimeDays: 12, certification: null, unitPrice: null, verified: false },
  { id: 's5', name: 'Evergreen Supply', location: 'Jacksonville, FL', category: 'Industrial supplies', products: ['Safety gloves', 'Pumps'], leadTimeDays: 3, certification: 'ISO 9001', unitPrice: 145, verified: true },
  { id: 's6', name: 'Cedar Build Materials', location: 'Orlando, FL', category: 'Construction', products: ['Lumber', 'Steel beams'], leadTimeDays: 7, certification: null, unitPrice: 110, verified: false },
];
