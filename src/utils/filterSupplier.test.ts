import { describe, it, expect } from 'vitest';
import { suppliers } from '../data/suppliers';
import { filterSuppliers } from './filterSuppliers';

describe('Supplier search and filtering', () => {
  it('returns all suppliers when the search is empty', () => {
    expect(filterSuppliers(suppliers, '', false))
      .toHaveLength(6);
  });

  it('searches suppliers by name', () => {
    const results = filterSuppliers(
      suppliers, 'Atlas', false
    );

    expect(results).toHaveLength(1);
    expect(results[0]?.name).toBe('Atlas Components');
  });

  it('searches suppliers by location', () => {
    expect(filterSuppliers(suppliers, 'Miami', false))
      .toHaveLength(2);
  });

  it('searches suppliers by product', () => {
    expect(filterSuppliers(suppliers, 'Bearings', false))
      .toHaveLength(2);
  });

  it('searches suppliers by category', () => {
    expect(filterSuppliers(suppliers, 'Construction', false))
      .toHaveLength(2);
  });

  it('performs case-insensitive searches', () => {
    expect(filterSuppliers(suppliers, 'MIAMI', false))
      .toEqual(filterSuppliers(suppliers, 'miami', false));
  });

  it('ignores surrounding whitespace', () => {
    expect(filterSuppliers(suppliers, '  Miami  ', false))
      .toHaveLength(2);
  });

  it('returns no suppliers when nothing matches', () => {
    expect(filterSuppliers(suppliers, 'zzzz', false))
      .toHaveLength(0);
  });

  it('returns only verified suppliers when enabled', () => {
    const results = filterSuppliers(suppliers, '', true);

    expect(results).toHaveLength(3);
    expect(results.every(supplier => supplier.verified))
      .toBe(true);
  });

  it('combines search and verification filters', () => {
    const results = filterSuppliers(
      suppliers, 'Miami', true
    );

    expect(results).toHaveLength(1);
    expect(results[0]?.name).toBe('Atlas Components');
  });
});