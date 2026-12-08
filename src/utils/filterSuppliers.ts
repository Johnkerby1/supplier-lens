import type { Supplier } from '../types';

export function filterSuppliers(
  suppliers: Supplier[],
  searchQuery: string,
  verifiedOnly: boolean,
  category: string = '',
  location: string = ''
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

    const matchesCategory =
      category === '' || supplier.category === category;

    const matchesLocation =
      location === '' || supplier.location === location;

    return (
      matchesSearch &&
      matchesVerification &&
      matchesCategory &&
      matchesLocation
    );
  });
}