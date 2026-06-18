import { z } from "zod";

import { TRANSACTION_TYPES } from "../config/constants.js";

export const createProductSchema = z.object({
  body: z.object({
    name: z.string().trim().min(1, "Product name is required."),
    sku: z.string().trim().min(1, "SKU is required."),
    category: z.string().trim().min(1, "Category is required."),
    unitPrice: z.coerce.number().min(0, "Unit price must be greater than or equal to 0."),
    stock: z.coerce.number().int().min(0, "Stock must be greater than or equal to 0."),
    lowStockThreshold: z.coerce
      .number()
      .int()
      .min(0, "Low stock threshold must be greater than or equal to 0."),
  }),
  params: z.object({}).optional().default({}),
  query: z.object({}).optional().default({}),
});

export const updateStockSchema = z.object({
  body: z.object({
    type: z.enum([TRANSACTION_TYPES.INCREASE, TRANSACTION_TYPES.DECREASE]),
    changeAmount: z.coerce
      .number()
      .int()
      .positive("Change amount must be greater than 0."),
  }),
  params: z.object({
    id: z.coerce.number().int().positive("Product id must be a positive integer."),
  }),
  query: z.object({}).optional().default({}),
});
