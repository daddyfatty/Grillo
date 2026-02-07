import { z } from "zod";

export const wooProductImageSchema = z.object({
  id: z.number(),
  src: z.string(),
  name: z.string().optional(),
  alt: z.string().optional(),
});

export const wooCategorySchema = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string(),
  parent: z.number().optional(),
  description: z.string().optional(),
  image: wooProductImageSchema.nullable().optional(),
  count: z.number().optional(),
});

export const wooProductAttributeSchema = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string().optional(),
  position: z.number().optional(),
  visible: z.boolean().optional(),
  variation: z.boolean().optional(),
  options: z.array(z.string()),
});

export const wooVariationAttributeSchema = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string().optional(),
  option: z.string(),
});

export const wooVariationSchema = z.object({
  id: z.number(),
  price: z.string(),
  regular_price: z.string(),
  sale_price: z.string(),
  on_sale: z.boolean(),
  stock_status: z.string(),
  attributes: z.array(wooVariationAttributeSchema),
  image: wooProductImageSchema.optional(),
});

export const wooProductSchema = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string(),
  type: z.string(),
  status: z.string(),
  description: z.string(),
  short_description: z.string(),
  sku: z.string(),
  price: z.string(),
  regular_price: z.string(),
  sale_price: z.string(),
  on_sale: z.boolean(),
  stock_status: z.string(),
  categories: z.array(wooCategorySchema),
  images: z.array(wooProductImageSchema),
  attributes: z.array(wooProductAttributeSchema).optional(),
  variations: z.array(z.number()).optional(),
  related_ids: z.array(z.number()).optional(),
  permalink: z.string().optional(),
});

export const cartItemSchema = z.object({
  product: wooProductSchema,
  quantity: z.number().min(1),
  variation_id: z.number().optional(),
  variation_attributes: z.record(z.string()).optional(),
});

export const cartSchema = z.object({
  items: z.array(cartItemSchema),
});

export type WooProduct = z.infer<typeof wooProductSchema>;
export type WooCategory = z.infer<typeof wooCategorySchema>;
export type WooProductImage = z.infer<typeof wooProductImageSchema>;
export type CartItem = z.infer<typeof cartItemSchema>;
export type Cart = z.infer<typeof cartSchema>;

export type User = {
  id: string;
  username: string;
  password: string;
};
export type InsertUser = Omit<User, "id">;
