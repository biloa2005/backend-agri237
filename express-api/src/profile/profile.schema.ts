import { z } from "zod";

export const updateProfileSchema = z.object({
  nom: z.string().trim().min(1, "Le nom est requis").max(100).optional(),
  prenom: z.string().trim().max(100).nullable().optional(),
  telephone: z.string().trim().max(30).nullable().optional(),
  adresse: z.string().trim().max(255).nullable().optional(),
  photoUrl: z
    .string()
    .trim()
    .url("URL de photo invalide")
    .max(500)
    .nullable()
    .optional(),
  estAgriculteur: z.boolean().optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;