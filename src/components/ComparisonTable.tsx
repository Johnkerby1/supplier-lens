import type { Supplier } from "../types";
import { formatLeadTime, formatPrice } from "../utils/format";

type Props = {
  suppliers: Supplier[];
  onRemove: (supplierId: Supplier["id"]) => void;
};

type ComparisonRow = {
  label: string;
  getValue: (supplier: Supplier) => string;
};

const comparisonRows: ComparisonRow[] = [
  {
    label: "Category",
    getValue: (supplier) => supplier.category,
  },
  {
    label: "Location",
    getValue: (supplier) => supplier.location,
  },
  {
    label: "Products",
    getValue: (supplier) => supplier.products.join(", ") || "Unknown",
  },
  {
    label: "Lead time",
    getValue: (supplier) => formatLeadTime(supplier.leadTimeDays),
  },
  {
    label: "Certification",
    getValue: (supplier) => supplier.certification ?? "Unknown",
  },
  {
    label: "Demo price",
    getValue: (supplier) => formatPrice(supplier.unitPrice),
  },
  {
    label: "Verification",
    getValue: (supplier) =>
      supplier.verified ? "Demo verified" : "Not verified",
  },
];

export function ComparisonTable({ suppliers, onRemove }: Props) {
  return (
    <section className="comparison-panel" aria-labelledby="comparison-heading">
      <h2 id="comparison-heading">Supplier comparison</h2>

      {suppliers.length < 2 ? (
        <p className="comparison-empty">
          Select at least two suppliers to compare them side by side.
        </p>
      ) : (
        <>
          <p className="muted">
            Compare supplier capabilities using available information.
          </p>

          <div
            className="comparison-table-wrapper"
            role="region"
            aria-label="Supplier comparison table"
            tabIndex={0}
          >
            <table className="comparison-table">
              <caption className="comparison-caption">
                Comparing {suppliers.length} selected suppliers
              </caption>

              <thead>
                <tr>
                  <th scope="col">Attribute</th>

                  {suppliers.map((supplier) => (
                    <th key={supplier.id} scope="col">
                      <div className="comparison-column-heading">
                        <span>{supplier.name}</span>

                        <button
                          type="button"
                          className="remove-supplier-button"
                          aria-label={`Remove ${supplier.name} from comparison`}
                          onClick={() => onRemove(supplier.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>

                    {suppliers.map((supplier) => {
                      const value = row.getValue(supplier);

                      return (
                        <td
                          key={supplier.id}
                          className={value === "Unknown" ? "unknown-value" : ""}
                        >
                          {value}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="comparison-note">
            All supplier information is fictional. Unknown values are not
            estimated. Demo prices are illustrative and are not comparable
            supplier quotes.
          </p>
        </>
      )}
    </section>
  );
}
