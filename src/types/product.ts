import { z } from "zod";

export const ProductSchema = z.object({
  id: z.number(),
  title: z.string(),
});

export const ProductSearchResponseSchema = z.object({
  products: z.array(ProductSchema),
});

export type Product = z.infer<typeof ProductSchema>;
