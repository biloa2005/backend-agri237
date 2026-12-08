import { prisma } from "../config/prisma.js"; // adaptez vers votre instance PrismaClient
import type { UpdateProfileInput } from "./profile.schema.js";

const publicProfileSelect = {
  id: true,
  nom: true,
  prenom: true,
  email: true,
  telephone: true,
  role: true,
  estAgriculteur: true,
  photoUrl: true,
  adresse: true,
  estActif: true,
  createdAt: true,
  updatedAt: true,
} as const;

export async function getProfileById(userId: string) {
  return prisma.utilisateur.findUnique({
    where: { id: userId },
    select: publicProfileSelect,
  });
}

export async function updateProfileById(userId: string, data: UpdateProfileInput) {
  const payload: Record<string, unknown> = {};

  if (data.nom !== undefined) payload.nom = data.nom;
  if (data.prenom !== undefined) payload.prenom = data.prenom;
  if (data.telephone !== undefined) payload.telephone = data.telephone;
  if (data.adresse !== undefined) payload.adresse = data.adresse;
  if (data.photoUrl !== undefined) payload.photoUrl = data.photoUrl;
  if (data.estAgriculteur !== undefined) payload.estAgriculteur = data.estAgriculteur;

  return prisma.utilisateur.update({
    where: { id: userId },
    data: payload,
    select: publicProfileSelect,
  });
}