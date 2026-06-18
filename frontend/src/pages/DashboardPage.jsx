import {
  AlertTriangle,
  Boxes,
  CircleDollarSign,
  Layers3,
  Plus,
  RefreshCcw,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { AddProductModal } from "../components/products/AddProductModal.jsx";
import { Button } from "../components/ui/Button.jsx";
import { EmptyState } from "../components/ui/EmptyState.jsx";
import { Loader } from "../components/ui/Loader.jsx";
import { SummaryCard } from "../components/ui/SummaryCard.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";
import { inventoryService } from "../services/inventoryService.js";
import { extractApiErrorMessage } from "../utils/api.js";
import { formatCurrency, formatDate, formatDateTime } from "../utils/formatters.js";

export function DashboardPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "ADMIN";
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const response = await inventoryService.getDashboardSummary();
      setSummary(response.data);
    } catch (error) {
      toast.error(extractApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return <Loader label="Loading dashboard..." />;
  }

  if (!summary) {
    return (
      <EmptyState
        title="Dashboard unavailable"
        description="We couldn't load the dashboard summary right now."
      />
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-5xl font-bold tracking-tight">Dashboard</h1>
          <p className="mt-3 text-2xl text-slate-500">{formatDate(new Date())}</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={loadDashboard}>
            <RefreshCcw size={18} />
            Refresh
          </Button>
          {isAdmin ? (
            <Button onClick={() => setAddModalOpen(true)}>
              <Plus size={18} />
              Add Item
            </Button>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Items"
          value={summary.totalItems}
          subtitle="Across all categories"
          icon={Boxes}
        />
        <SummaryCard
          title="Low Stock Alerts"
          value={summary.lowStockAlerts}
          subtitle="Need reordering soon"
          icon={AlertTriangle}
          tone="alert"
        />
        <SummaryCard
          title="Categories"
          value={summary.categories}
          subtitle="Tracked product groups"
          icon={Layers3}
        />
        <SummaryCard
          title="Total Value"
          value={formatCurrency(summary.totalValue)}
          subtitle={`${summary.totalUnits} units in inventory`}
          icon={CircleDollarSign}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_1fr]">
        <section className="panel p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-3xl font-bold">Recent Activity</h2>
              <p className="mt-2 text-lg text-slate-500">Last stock updates across inventory</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {summary.recentActivity.length ? (
              summary.recentActivity.map((activity) => {
                const isIncrease = activity.type === "INCREASE";

                return (
                  <div
                    key={activity.id}
                    className="rounded-[24px] border border-slate-200 bg-white px-5 py-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xl font-semibold text-slate-900">
                          Stock {isIncrease ? "increased" : "decreased"} - {activity.product.name}
                        </p>
                        <p className="mt-2 text-sm text-slate-500">
                          {activity.changeAmount} units | {activity.previousStock} to{" "}
                          {activity.newStock}
                        </p>
                      </div>
                      <span className="text-sm text-slate-500">
                        {formatDateTime(activity.createdAt)}
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="rounded-[24px] border border-dashed border-slate-200 px-5 py-10 text-center text-slate-500">
                No transactions yet. Create a product or update stock to populate activity.
              </div>
            )}
          </div>
        </section>

        <section className="panel p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-3xl font-bold">Low Stock Items</h2>
              <p className="mt-2 text-lg text-slate-500">Items below reorder level</p>
            </div>
            <AlertTriangle size={22} className="text-rose-500" />
          </div>

          <div className="mt-6 overflow-x-auto">
            {summary.lowStockItems.length ? (
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-left text-sm text-slate-500">
                    <th className="table-cell font-semibold">Item Name</th>
                    <th className="table-cell font-semibold">Category</th>
                    <th className="table-cell font-semibold">Current</th>
                    <th className="table-cell font-semibold">Reorder</th>
                  </tr>
                </thead>
                <tbody>
                  {summary.lowStockItems.slice(0, 5).map((item) => (
                    <tr key={item.id} className="border-b border-slate-100 last:border-0">
                      <td className="table-cell font-semibold text-slate-900">{item.name}</td>
                      <td className="table-cell">{item.category}</td>
                      <td className="table-cell font-semibold text-rose-500">{item.stock}</td>
                      <td className="table-cell text-slate-500">{item.lowStockThreshold}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="rounded-[24px] border border-dashed border-slate-200 px-5 py-10 text-center text-slate-500">
                No low stock alerts. Inventory levels look healthy.
              </div>
            )}
          </div>
        </section>
      </div>

      <AddProductModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onCreated={loadDashboard}
      />
    </div>
  );
}
