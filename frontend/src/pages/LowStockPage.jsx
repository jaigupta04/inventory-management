import { useEffect, useState } from "react";
import { toast } from "sonner";

import { EmptyState } from "../components/ui/EmptyState.jsx";
import { Loader } from "../components/ui/Loader.jsx";
import { inventoryService } from "../services/inventoryService.js";
import { extractApiErrorMessage } from "../utils/api.js";
import { formatCurrency, formatDateTime } from "../utils/formatters.js";

export function LowStockPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLowStockProducts = async () => {
      try {
        setLoading(true);
        const response = await inventoryService.getLowStockProducts();
        setProducts(response.data);
      } catch (error) {
        toast.error(extractApiErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    loadLowStockProducts();
  }, []);

  if (loading) {
    return <Loader label="Loading low stock items..." />;
  }

  if (!products.length) {
    return (
      <EmptyState
        title="No low stock alerts"
        description="Every product is currently above its configured reorder threshold."
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-5xl font-bold tracking-tight">Low Stock View</h1>
        <p className="mt-2 text-lg text-slate-500">
          Products where current stock is at or below the configured threshold.
        </p>
      </div>

      <div className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead className="bg-rose-50/70">
              <tr className="text-left text-sm text-slate-500">
                <th className="table-cell font-semibold">Product</th>
                <th className="table-cell font-semibold">Category</th>
                <th className="table-cell font-semibold">SKU</th>
                <th className="table-cell font-semibold">Unit Price</th>
                <th className="table-cell font-semibold">Current Stock</th>
                <th className="table-cell font-semibold">Threshold</th>
                <th className="table-cell font-semibold">Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t border-slate-100 bg-rose-50/35">
                  <td className="table-cell font-semibold text-slate-900">{product.name}</td>
                  <td className="table-cell">{product.category}</td>
                  <td className="table-cell">{product.sku}</td>
                  <td className="table-cell">{formatCurrency(product.unitPrice)}</td>
                  <td className="table-cell font-semibold text-rose-500">{product.stock}</td>
                  <td className="table-cell">{product.lowStockThreshold}</td>
                  <td className="table-cell text-slate-500">{formatDateTime(product.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
