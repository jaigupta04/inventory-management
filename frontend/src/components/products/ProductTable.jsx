import { Eye, PackagePlus, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";

import { formatCurrency, formatDateTime } from "../../utils/formatters.js";
import { Button } from "../ui/Button.jsx";

export function ProductTable({ products, isAdmin, onUpdateStock }) {
  return (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-slate-50">
            <tr className="text-left text-sm text-slate-500">
              <th className="table-cell font-semibold">Product</th>
              <th className="table-cell font-semibold">Category</th>
              <th className="table-cell font-semibold">SKU</th>
              <th className="table-cell font-semibold">Unit Price</th>
              <th className="table-cell font-semibold">Stock</th>
              <th className="table-cell font-semibold">Threshold</th>
              <th className="table-cell font-semibold">Updated</th>
              <th className="table-cell font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const isLowStock = product.stock <= product.lowStockThreshold;

              return (
                <tr
                  key={product.id}
                  className={isLowStock ? "bg-rose-50/70" : "border-t border-slate-100 bg-white"}
                >
                  <td className="table-cell">
                    <div>
                      <p className="font-semibold text-slate-900">{product.name}</p>
                      <p className="mt-1 text-xs text-slate-500">#{product.id}</p>
                    </div>
                  </td>
                  <td className="table-cell">{product.category}</td>
                  <td className="table-cell">{product.sku}</td>
                  <td className="table-cell">{formatCurrency(product.unitPrice)}</td>
                  <td className="table-cell">
                    <div className="inline-flex items-center gap-2">
                      {isLowStock ? <ShieldAlert size={16} className="text-rose-500" /> : null}
                      <span className={isLowStock ? "font-semibold text-rose-500" : "text-slate-800"}>
                        {product.stock}
                      </span>
                    </div>
                  </td>
                  <td className="table-cell">{product.lowStockThreshold}</td>
                  <td className="table-cell text-slate-500">{formatDateTime(product.updatedAt)}</td>
                  <td className="table-cell">
                    <div className="flex flex-wrap gap-2">
                      <Link
                        to={`/products/${product.id}/history`}
                        className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        <Eye size={16} />
                        History
                      </Link>
                      {isAdmin ? (
                        <Button className="px-3 py-2" onClick={() => onUpdateStock(product)}>
                          <PackagePlus size={16} />
                          Update Stock
                        </Button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
