import type { Supplier } from '../types';

export function filterSuppliers(
  suppliers: Supplier[],
  searchQuery: string,
  verifiedOnly: boolean
): Supplier[] {
  const query = searchQuery.trim().toLowerCase();

  return suppliers.filter((supplier) => {
    const matchesSearch = [
      supplier.name,
      supplier.location,
      supplier.category,
      ...supplier.products,
    ].some((value) =>
      value.toLowerCase().includes(query)
    );

    const matchesVerification =
      !verifiedOnly || supplier.verified;

    return matchesSearch && matchesVerification;
  });
}