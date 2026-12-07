export function formatPrice(price: number | null): string {
  return price === null ? 'Unknown' : new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
}

export function formatLeadTime(days: number | null): string {
  return days === null ? 'Unknown' : `${days} ${days === 1 ? 'day' : 'days'}`;
}
