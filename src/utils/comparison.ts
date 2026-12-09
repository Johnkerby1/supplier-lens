import type { Supplier } from "../types";

export const MAX_COMPARISON = 3;

export function toggleSupplier(
  selectedIds: Supplier["id"][],
  supplierId: Supplier["id"],
): Supplier["id"][] {
  if (selectedIds.includes(supplierId)) {
    return selectedIds.filter((id) => id !== supplierId);
  }

  if (selectedIds.length >= MAX_COMPARISON) {
    return selectedIds;
  }

  return [...selectedIds, supplierId];
}