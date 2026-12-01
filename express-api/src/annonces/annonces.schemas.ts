import { z } from "zod";

const booleanFromForm = z
  .union([z.boolean(), z.enum(["true", "false"])])
  .transform((val) => (typeof val === "boolean" ? val : val === "true"));

export const createAnnonceSchema = z.object({
  nom: z.string().trim().min(2, "Le nom est trop court").max(120),
  description: z.string().trim().min(5, "La description est trop courte").max(5000),
  prix: z.coerce
    .number()
    .finite()
    .positive("Le prix doit être supérieur à 0")
    .max(9999999999.99),
  unite: z.string().trim().min(1).max(30).default("kg"),
  localisation: z.string().trim().max(150).optional(),
  estDisponible: booleanFromForm.optional().default(true),
  categorieId: z.string().uuid("categorieId doit être un UUID valide"),
});

export const updateAnnonceSchema = z
  .object({
    nom: z.string().trim().min(2).max(120).optional(),
    description: z.string().trim().min(5).max(5000).optional(),
    prix: z.coerce.number().finite().positive().max(9999999999.99).optional(),
    unite: z.string().trim().min(1).max(30).optional(),
    localisation: z.string().trim().max(150).nullable().optional(),
    estDisponible: booleanFromForm.optional(),
    categorieId: z.string().uuid("categorieId doit être un UUID valide").optional(),
    supprimerPhoto: booleanFromForm.optional(),
  })
  .strict();

export const listAnnoncesQuerySchema = z.object({
  recherche: z.string().trim().max(100).optional(),
  categorieId: z.string().uuid().optional(),
  vendeurId: z.string().uuid().optional(),
  localisation: z.string().trim().max(100).optional(),
  disponible: z.enum(["true", "false"]).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

export type CreateAnnonceInput = z.infer<typeof createAnnonceSchema>;
export type UpdateAnnonceInput = z.infer<typeof updateAnnonceSchema>;
export type ListAnnoncesQuery = z.infer<typeof listAnnoncesQuerySchema>;