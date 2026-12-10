import { useState } from "react";
import { SupplierCard } from "./components/SupplierCard";
import { suppliers } from "./data/suppliers";
import { filterSuppliers } from "./utils/filterSuppliers";
import { MAX_COMPARISON, toggleSupplier } from "./utils/comparison";
import type { Supplier } from "./types";
import { ComparisonTable } from "./components/ComparisonTable";

const categories = [
  ...new Set(suppliers.map((supplier) => supplier.category)),
].sort();

const locations = [
  ...new Set(suppliers.map((supplier) => supplier.location)),
].sort();

export default function App() {
  // Supplier filtering state
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [location, setLocation] = useState<string>("");

  // Supplier comparison state
  const [selectedIds, setSelectedIds] = useState<Supplier["id"][]>([]);

  const visibleSuppliers = filterSuppliers(
    suppliers,
    searchQuery,
    verifiedOnly,
    category,
    location,
  );

  const selectedSuppliers = selectedIds
    .map((id) => suppliers.find((supplier) => supplier.id === id))
    .filter((supplier): supplier is Supplier => supplier !== undefined);

  function resetFilters() {
    setSearchQuery("");
    setVerifiedOnly(false);
    setCategory("");
    setLocation("");
  }

  function handleToggleSupplier(supplierId: Supplier["id"]) {
    setSelectedIds((previousIds) => toggleSupplier(previousIds, supplierId));
  }

  return (
    <>
      <header className="topbar">
        <div className="wrap brand">
          <span className="logo" aria-hidden="true">
            SL
          </span>
          <strong>SupplierLens</strong>
          <span className="header-caption">Portfolio demo</span>
        </div>
      </header>

      <main className="wrap">
        <section className="hero">
          <p className="eyebrow">Sourcing workspace / Directory</p>

          <h1>Find the right supplier.</h1>

          <p>
            Explore supplier capabilities and compare sourcing options with
            transparent data.
          </p>
        </section>

        <section className="toolbar" aria-label="Supplier filters">
          <label className="checkbox">
            <input
              type="checkbox"
              name="verifiedOnly"
              checked={verifiedOnly}
              onChange={(event) => setVerifiedOnly(event.target.checked)}
            />{" "}
            Demo verified only
          </label>

          <label className="search-field">
            <span>Search suppliers</span>
            <input
              type="search"
              placeholder="Search by name, product or location..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </label>

          <label className="filter-field">
            <span>Category</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="">All categories</option>

              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-field">
            <span>Location</span>
            <select
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            >
              <option value="">All locations</option>

              {locations.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <button type="button" className="reset-button" onClick={resetFilters}>
            Reset filters
          </button>

          <p className="count" aria-live="polite">
            {visibleSuppliers.length} of {suppliers.length} suppliers
          </p>
        </section>

        <section
          className="comparison-summary"
          aria-label="Comparison controls"
        >
          <p aria-live="polite">
            {selectedIds.length} of {MAX_COMPARISON} suppliers selected
          </p>

          <button
            type="button"
            className="reset-button"
            disabled={selectedIds.length === 0}
            onClick={() => setSelectedIds([])}
          >
            Clear comparison
          </button>

          {selectedIds.length === MAX_COMPARISON && (
            <p>Maximum selection reached.</p>
          )}
        </section>

        <section className="supplier-grid" aria-label="Supplier results">
          {visibleSuppliers.map((supplier) => (
            <SupplierCard
              key={supplier.id}
              supplier={supplier}
              selected={selectedIds.includes(supplier.id)}
              selectionDisabled={
                selectedIds.length >= MAX_COMPARISON &&
                !selectedIds.includes(supplier.id)
              }
              onToggle={handleToggleSupplier}
            />
          ))}

          {visibleSuppliers.length === 0 && (
            <p>No suppliers match your filters.</p>
          )}
        </section>

        <ComparisonTable
          suppliers={selectedSuppliers}
          onRemove={handleToggleSupplier}
        />

        <footer>
          Independent educational project. All companies, prices and
          verification statuses are fictional. Prices are illustrative and not
          comparable quotes.
        </footer>
      </main>
    </>
  );
}
