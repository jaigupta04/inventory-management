import { z } from "zod";

export const idParamSchema = z.object({
  body: z.object({}).optional().default({}),
  params: z.object({
    id: z.coerce.number().int().positive("Product id must be a positive integer."),
  }),
  query: z.object({}).optional().default({}),
});
