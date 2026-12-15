import { z } from "zod";

const booleanFromQuery = z
  .enum(["true", "false"])
  .transform((value) => value === "true");

export const listUsersQuerySchema = z.object({
  recherche: z.string().trim().max(100).optional(),
  role: z.enum(["ADMIN", "USER"]).optional(),
  estActif: booleanFromQuery.optional(),
  estAgriculteur: booleanFromQuery.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const createAdminSchema = z.object({
  nom: z.string().trim().min(2).max(100),
  prenom: z.string().trim().max(100).optional(),
  email: z.string().trim().email().toLowerCase(),
  motDePasse: z.string().min(8).max(128),
  telephone: z.string().trim().min(6).max(30).optional(),
});

export const updateUserRoleSchema = z.object({
  role: z.enum(["ADMIN", "USER"]),
});

export const updateUserStatusSchema = z.object({
  estActif: z.boolean(),
});

export type ListUsersQuery = z.infer<typeof listUsersQuerySchema>;
export type CreateAdminInput = z.infer<typeof createAdminSchema>;
