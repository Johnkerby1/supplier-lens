import { describe, expect, it } from 'vitest';
import { formatLeadTime, formatPrice } from './format';

describe('supplier data formatting', () => {
  it('does not guess unknown values', () => {
    expect(formatPrice(null)).toBe('Unknown');
    expect(formatLeadTime(null)).toBe('Unknown');
  });
  it('does not confuse zero with missing data', () => {
    expect(formatPrice(0)).toBe('$0.00');
    expect(formatLeadTime(0)).toBe('0 days');
  });
  it('formats known values', () => {
    expect(formatPrice(120)).toBe('$120.00');
    expect(formatLeadTime(1)).toBe('1 day');
  });
});
