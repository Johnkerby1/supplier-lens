import { describe, it, expect } from "vitest";
import { suppliers } from "../data/suppliers";
import { filterSuppliers } from "./filterSuppliers";

describe("Supplier search and filtering", () => {
  it("returns all suppliers when the search is empty", () => {
    expect(filterSuppliers(suppliers, "", false)).toHaveLength(6);
  });

  it("searches suppliers by name", () => {
    const results = filterSuppliers(suppliers, "Atlas", false);

    expect(results).toHaveLength(1);
    expect(results[0]?.name).toBe("Atlas Components");
  });

  it("searches suppliers by location", () => {
    expect(filterSuppliers(suppliers, "Miami", false)).toHaveLength(2);
  });

  it("searches suppliers by product", () => {
    expect(filterSuppliers(suppliers, "Bearings", false)).toHaveLength(2);
  });

  it("searches suppliers by category", () => {
    expect(filterSuppliers(suppliers, "Construction", false)).toHaveLength(2);
  });

  it("performs case-insensitive searches", () => {
    expect(filterSuppliers(suppliers, "MIAMI", false)).toEqual(
      filterSuppliers(suppliers, "miami", false),
    );
  });

  it("ignores surrounding whitespace", () => {
    expect(filterSuppliers(suppliers, "  Miami  ", false)).toHaveLength(2);
  });

  it("returns no suppliers when nothing matches", () => {
    expect(filterSuppliers(suppliers, "zzzz", false)).toHaveLength(0);
  });

  it("returns only verified suppliers when enabled", () => {
    const results = filterSuppliers(suppliers, "", true);

    expect(results).toHaveLength(3);
    expect(results.every((supplier) => supplier.verified)).toBe(true);
  });

  it("combines search and verification filters", () => {
    const results = filterSuppliers(suppliers, "Miami", true);

    expect(results).toHaveLength(1);
    expect(results[0]?.name).toBe("Atlas Components");
  });
});
describe("Advanced supplier filtering", () => {
  it("filters suppliers by category", () => {
    const results = filterSuppliers(suppliers, "", false, "Manufacturing");

    expect(results).toHaveLength(2);
    expect(
      results.every((supplier) => supplier.category === "Manufacturing"),
    ).toBe(true);
  });

  it("filters suppliers by location", () => {
    const results = filterSuppliers(suppliers, "", false, "", "Orlando, FL");

    expect(results).toHaveLength(2);
    expect(
      results.every((supplier) => supplier.location === "Orlando, FL"),
    ).toBe(true);
  });

  it("combines category and location filters", () => {
    const results = filterSuppliers(
      suppliers,
      "",
      false,
      "Construction",
      "Orlando, FL",
    );

    expect(results).toHaveLength(1);
    expect(results[0]?.name).toBe("Cedar Build Materials");
  });

  it("returns no results for incompatible filters", () => {
    const results = filterSuppliers(
      suppliers,
      "",
      false,
      "Manufacturing",
      "Tampa, FL",
    );

    expect(results).toHaveLength(0);
  });

  it("combines category and verification filters", () => {
    const results = filterSuppliers(suppliers, "", true, "Manufacturing");

    expect(results).toHaveLength(1);
    expect(results[0]?.name).toBe("Atlas Components");
  });

  it("combines search and category filters", () => {
    const results = filterSuppliers(
      suppliers,
      "Bearings",
      false,
      "Manufacturing",
    );

    expect(results).toHaveLength(1);
    expect(results[0]?.name).toBe("Atlas Components");
  });

  it("combines all four filters", () => {
    const results = filterSuppliers(
      suppliers,
      "Bearings",
      true,
      "Manufacturing",
      "Miami, FL",
    );

    expect(results).toHaveLength(1);
    expect(results[0]?.name).toBe("Atlas Components");
  });

  it("returns all suppliers when all filters are cleared", () => {
    const results = filterSuppliers(suppliers, "", false, "", "");

    expect(results).toHaveLength(6);
    expect(results).toEqual(suppliers);
  });
});
