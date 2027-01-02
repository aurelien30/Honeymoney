import { z } from "zod";

// Listes fermées : seules ces valeurs sont acceptées.
const fields = {
  name: z.string().trim().min(1).max(50),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Couleur au format #RRGGBB"),
  icon: z.enum(["wallet", "home", "food", "transport", "health", "leisure", "other"]),
};

export const createCategorySchema = z.strictObject({
  ...fields,
  type: z.enum(["INCOME", "EXPENSE"]),
});

// Le type ne change pas : des transactions peuvent en dépendre.
export const updateCategorySchema = z
  .strictObject(fields)
  .partial()
  .refine((data) => Object.keys(data).length > 0, "Aucune modification");

export const idSchema = z.uuid();

export type CreateCategory = z.infer<typeof createCategorySchema>;
export type UpdateCategory = z.infer<typeof updateCategorySchema>;
