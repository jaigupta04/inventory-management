import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { inventoryService } from "../../services/inventoryService.js";
import { extractApiErrorMessage } from "../../utils/api.js";
import { Button } from "../ui/Button.jsx";
import { Modal } from "../ui/Modal.jsx";

const stockSchema = z.object({
  type: z.enum(["INCREASE", "DECREASE"]),
  changeAmount: z.coerce.number().int().positive("Amount must be greater than 0."),
});

export function UpdateStockModal({ product, open, onClose, onUpdated }) {
  const {
    register,
    watch,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(stockSchema),
    defaultValues: {
      type: "INCREASE",
      changeAmount: 1,
    },
  });

  useEffect(() => {
    if (!open) {
      reset({
        type: "INCREASE",
        changeAmount: 1,
      });
    }
  }, [open, reset]);

  const selectedType = watch("type");
  const changeAmount = Number(watch("changeAmount") || 0);
  const projectedStock =
    selectedType === "INCREASE"
      ? (product?.stock ?? 0) + changeAmount
      : (product?.stock ?? 0) - changeAmount;

  const onSubmit = async (values) => {
    try {
      await inventoryService.updateStock(product.id, values);
      toast.success("Stock updated successfully.");
      onUpdated?.();
      onClose();
    } catch (error) {
      toast.error(extractApiErrorMessage(error));
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Update Stock"
      subtitle={product ? `Adjust inventory for ${product.name} (${product.sku})` : ""}
    >
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-4 rounded-3xl bg-slate-50 p-5 md:grid-cols-3">
          <Metric label="Current Stock" value={product?.stock ?? 0} />
          <Metric label="Threshold" value={product?.lowStockThreshold ?? 0} />
          <Metric
            label="Projected Stock"
            value={projectedStock}
            highlight={projectedStock < 0}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">Change Type</span>
            <select className="field" {...register("type")}>
              <option value="INCREASE">Increase</option>
              <option value="DECREASE">Decrease</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">Amount</span>
            <input className="field" type="number" {...register("changeAmount")} />
            {errors.changeAmount ? (
              <span className="mt-2 block text-sm text-rose-500">{errors.changeAmount.message}</span>
            ) : null}
          </label>
        </div>

        {projectedStock < 0 ? (
          <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-500">
            This update would result in negative inventory and will be rejected.
          </p>
        ) : null}

        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting || projectedStock < 0}>
            {isSubmitting ? "Updating..." : "Apply Change"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

function Metric({ label, value, highlight = false }) {
  return (
    <div className="rounded-2xl bg-white px-4 py-3">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`mt-2 text-2xl font-bold ${highlight ? "text-rose-500" : "text-slate-900"}`}>
        {value}
      </p>
    </div>
  );
}
