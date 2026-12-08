import { useState } from 'react';
import { SupplierCard } from './components/SupplierCard';
import { suppliers } from './data/suppliers';
import { filterSuppliers } from './utils/filterSuppliers';

export default function App() {
const [verifiedOnly, setVerifiedOnly] = useState(false);
const [searchQuery, setSearchQuery] = useState<string>('');

const visibleSuppliers = filterSuppliers(
  suppliers,
  searchQuery,
  verifiedOnly
);
  // TODO (Ticket 2): add category and location filters.
  // TODO (Ticket 3): manage selected supplier IDs and render a comparison table.
  return (
    <>
      <header className="topbar"><div className="wrap brand"><span className="logo" aria-hidden="true">SL</span><strong>SupplierLens</strong><span className="header-caption">Portfolio demo</span></div></header>
      <main className="wrap">
        <section className="hero"><p className="eyebrow">Sourcing workspace / Directory</p><h1>Find the right supplier.</h1><p>Explore supplier capabilities and compare sourcing options with transparent data.</p></section>
        <section className="toolbar" aria-label="Supplier filters">
          <label className="checkbox"><input type="checkbox" checked={verifiedOnly} onChange={(event) => setVerifiedOnly(event.target.checked)} /> Demo verified only</label>
          <label className="search-field">
          <span>Search suppliers</span>
          <input
          type="search"
          placeholder="Search by name, product or location..."
          value={searchQuery}
          onChange={(event) =>
          setSearchQuery(event.target.value)
          }
          />
          </label>
          <p className="count" aria-live="polite">{visibleSuppliers.length} of {suppliers.length} suppliers</p>
        </section>
        <section className="supplier-grid" aria-label="Supplier results">
          {visibleSuppliers.map((supplier) => <SupplierCard key={supplier.id} supplier={supplier} />)}
          {visibleSuppliers.length === 0 && <p>No suppliers match your filters.</p>}
        </section>
        <footer>Independent educational project. All companies, prices and verification statuses are fictional. Prices are illustrative and not comparable quotes.</footer>
      </main>
    </>
  );
}
