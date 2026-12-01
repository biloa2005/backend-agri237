import { z } from "zod";

export const createAvisSchema = z.object({
  agriculteurId: z.string().uuid("agriculteurId doit être un UUID valide"),
  note: z.coerce
    .number()
    .int("La note doit être un entier")
    .min(1, "La note minimale est 1")
    .max(5, "La note maximale est 5"),
  commentaire: z.string().trim().max(2000).nullable().optional(),
});

export const updateAvisSchema = z
  .object({
    note: z.coerce
      .number()
      .int("La note doit être un entier")
      .min(1, "La note minimale est 1")
      .max(5, "La note maximale est 5")
      .optional(),
    commentaire: z.string().trim().max(2000).nullable().optional(),
  })
  .strict();

export const listAvisQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

export type CreateAvisInput = z.infer<typeof createAvisSchema>;
export type UpdateAvisInput = z.infer<typeof updateAvisSchema>;
export type ListAvisQuery = z.infer<typeof listAvisQuerySchema>;