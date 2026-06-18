import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";

import { TransactionTable } from "../components/products/TransactionTable.jsx";
import { EmptyState } from "../components/ui/EmptyState.jsx";
import { Loader } from "../components/ui/Loader.jsx";
import { inventoryService } from "../services/inventoryService.js";
import { extractApiErrorMessage } from "../utils/api.js";
import { formatCurrency, formatDateTime } from "../utils/formatters.js";

export function TransactionHistoryPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        setLoading(true);
        const [productResponse, historyResponse] = await Promise.all([
          inventoryService.getProductById(id),
          inventoryService.getProductHistory(id),
        ]);
        setProduct(productResponse.data);
        setTransactions(historyResponse.data);
      } catch (error) {
        toast.error(extractApiErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, [id]);

  if (loading) {
    return <Loader label="Loading transaction history..." />;
  }

  if (!product) {
    return (
      <EmptyState
        title="Product not found"
        description="We couldn't load the selected product or its transaction history."
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-900"
          >
            <ArrowLeft size={16} />
            Back to inventory
          </Link>
          <h1 className="mt-4 text-5xl font-bold tracking-tight">{product.name}</h1>
          <p className="mt-2 text-lg text-slate-500">
            SKU {product.sku} | Category {product.category}
          </p>
        </div>
        <div className="panel grid gap-3 p-5 md:grid-cols-3">
          <Metric label="Unit Price" value={formatCurrency(product.unitPrice)} />
          <Metric label="Current Stock" value={product.stock} />
          <Metric label="Updated At" value={formatDateTime(product.updatedAt)} />
        </div>
      </div>

      {transactions.length ? (
        <TransactionTable transactions={transactions} />
      ) : (
        <EmptyState
          title="No transactions recorded"
          description="This product has not had any stock updates yet."
        />
      )}
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-lg font-semibold text-slate-900">{value}</p>
    </div>
  );
}
