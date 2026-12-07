import type { Supplier } from '../types';
import { formatLeadTime, formatPrice } from '../utils/format';

type Props = { supplier: Supplier };

export function SupplierCard({ supplier }: Props) {
  return (
    <article className="supplier-card">
      <div className="card-top"><div><p className="eyebrow">{supplier.category}</p><h2>{supplier.name}</h2><p className="muted">{supplier.location}</p></div>
        <span className={supplier.verified ? 'status verified' : 'status'}>{supplier.verified ? 'Demo verified' : 'Not verified'}</span></div>
      <div className="products">{supplier.products.map((product) => <span key={product}>{product}</span>)}</div>
      <dl className="metrics">
        <div><dt>Lead time</dt><dd>{formatLeadTime(supplier.leadTimeDays)}</dd></div>
        <div><dt>Certification</dt><dd>{supplier.certification ?? 'Unknown'}</dd></div>
        <div><dt>Demo price</dt><dd>{formatPrice(supplier.unitPrice)}</dd></div>
      </dl>
      {/* TODO (Ticket 3): add a comparison button and typed callback props. */}
    </article>
  );
}
