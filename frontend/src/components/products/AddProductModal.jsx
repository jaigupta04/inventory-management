import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { inventoryService } from "../../services/inventoryService.js";
import { extractApiErrorMessage } from "../../utils/api.js";
import { Button } from "../ui/Button.jsx";
import { Modal } from "../ui/Modal.jsx";

const productSchema = z.object({
  name: z.string().trim().min(1, "Product name is required."),
  sku: z.string().trim().min(1, "SKU is required."),
  category: z.string().trim().min(1, "Category is required."),
  unitPrice: z.coerce.number().min(0, "Unit price must be at least 0."),
  stock: z.coerce.number().int().min(0, "Stock must be at least 0."),
  lowStockThreshold: z.coerce.number().int().min(0, "Threshold must be at least 0."),
});

export function AddProductModal({ open, onClose, onCreated }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      sku: "",
      category: "",
      unitPrice: 0,
      stock: 0,
      lowStockThreshold: 0,
    },
  });

  useEffect(() => {
    if (!open) {
      reset();
    }
  }, [open, reset]);

  const onSubmit = async (values) => {
    try {
      await inventoryService.createProduct(values);
      toast.success("Product created successfully.");
      onCreated?.();
      onClose();
      reset();
    } catch (error) {
      toast.error(extractApiErrorMessage(error));
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add Product"
      subtitle="Create a new product with inventory thresholds and pricing."
    >
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Product Name" error={errors.name?.message}>
            <input className="field" placeholder="Wireless Mouse" {...register("name")} />
          </Field>
          <Field label="SKU" error={errors.sku?.message}>
            <input className="field" placeholder="MOU-1001" {...register("sku")} />
          </Field>
          <Field label="Category" error={errors.category?.message}>
            <input className="field" placeholder="Peripherals" {...register("category")} />
          </Field>
          <Field label="Unit Price" error={errors.unitPrice?.message}>
            <input className="field" type="number" step="0.01" {...register("unitPrice")} />
          </Field>
          <Field label="Initial Stock" error={errors.stock?.message}>
            <input className="field" type="number" {...register("stock")} />
          </Field>
          <Field label="Low Stock Threshold" error={errors.lowStockThreshold?.message}>
            <input className="field" type="number" {...register("lowStockThreshold")} />
          </Field>
        </div>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Create Product"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-sm text-rose-500">{error}</span> : null}
    </label>
  );
}
