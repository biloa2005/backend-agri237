import argon2 from "argon2";
import { prisma } from "../config/prisma.js";
import { listAnnonces } from "../annonces/annonces.services.js";
import type { ListAnnoncesQuery } from "../annonces/annonces.schemas.js";
import type { CreateAdminInput, ListUsersQuery } from "./dashboard.schemas.js";

export class DashboardError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = "DashboardError";
  }
}

export async function getDashboardOverview() {
  const monthAgo = new Date();
  monthAgo.setDate(monthAgo.getDate() - 30);

  const [
    totalUtilisateurs,
    utilisateursActifs,
    utilisateursSuspendus,
    administrateurs,
    agriculteurs,
    nouveauxUtilisateurs30Jours,
    totalAnnonces,
    annoncesDisponibles,
    totalCategories,
    totalAvis,
    signalementsEnAttente,
  ] = await Promise.all([
    prisma.utilisateur.count(),
    prisma.utilisateur.count({ where: { estActif: true } }),
    prisma.utilisateur.count({ where: { estActif: false } }),
    prisma.utilisateur.count({ where: { role: "ADMIN" } }),
    prisma.utilisateur.count({ where: { estAgriculteur: true } }),
    prisma.utilisateur.count({ where: { createdAt: { gte: monthAgo } } }),
    prisma.produit.count(),
    prisma.produit.count({ where: { estDisponible: true } }),
    prisma.categorie.count(),
    prisma.avis.count(),
    prisma.signalement.count({ where: { statut: "EN_ATTENTE" } }),
  ]);

  return {
    utilisateurs: {
      total: totalUtilisateurs,
      actifs: utilisateursActifs,
      suspendus: utilisateursSuspendus,
      administrateurs,
      agriculteurs,
      nouveaux30DerniersJours: nouveauxUtilisateurs30Jours,
    },
    annonces: { total: totalAnnonces, disponibles: annoncesDisponibles },
    categories: { total: totalCategories },
    avis: { total: totalAvis },
    signalements: { enAttente: signalementsEnAttente },
  };
}

export async function getDashboardUsers(query: ListUsersQuery) {
  const skip = (query.page - 1) * query.limit;
  const where = {
    ...(query.role ? { role: query.role } : {}),
    ...(query.estActif !== undefined ? { estActif: query.estActif } : {}),
    ...(query.estAgriculteur !== undefined
      ? { estAgriculteur: query.estAgriculteur }
      : {}),
    ...(query.recherche
      ? {
          OR: [
            { nom: { contains: query.recherche, mode: "insensitive" as const } },
            { prenom: { contains: query.recherche, mode: "insensitive" as const } },
            { email: { contains: query.recherche, mode: "insensitive" as const } },
            { telephone: { contains: query.recherche, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.utilisateur.findMany({
      where,
      skip,
      take: query.limit,
      orderBy: { createdAt: "desc" },
      select: {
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
        _count: {
          select: { produits: true, avisDonnes: true, avisRecus: true },
        },
      },
    }),
    prisma.utilisateur.count({ where }),
  ]);

  return {
    items,
    pagination: {
      page: query.page,
      limit: query.limit,
      total,
      totalPages: Math.ceil(total / query.limit),
    },
  };
}

export async function getDashboardUser(userId: string) {
  const utilisateur = await prisma.utilisateur.findUnique({
    where: { id: userId },
    select: {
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
      _count: {
        select: {
          produits: true,
          avisDonnes: true,
          avisRecus: true,
          signalementsEnvoyes: true,
          signalementsRecus: true,
        },
      },
      produits: {
        take: 10,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          nom: true,
          prix: true,
          unite: true,
          estDisponible: true,
          createdAt: true,
          photos: {
            where: { estPrincipale: true },
            take: 1,
            select: { url: true },
          },
        },
      },
    },
  });

  if (!utilisateur) {
    throw new DashboardError(404, "Utilisateur introuvable.");
  }
  return utilisateur;
}

export async function getDashboardAnnonces(query: ListAnnoncesQuery) {
  return listAnnonces(query);
}

export async function createAdmin(input: CreateAdminInput) {
  const motDePasse = await argon2.hash(input.motDePasse, {
    type: argon2.argon2id,
  });

  return prisma.utilisateur.create({
    data: {
      nom: input.nom,
      prenom: input.prenom ?? null,
      email: input.email,
      motDePasse,
      telephone: input.telephone ?? null,
      role: "ADMIN",
    },
    select: {
      id: true,
      nom: true,
      prenom: true,
      email: true,
      telephone: true,
      role: true,
      estActif: true,
      createdAt: true,
    },
  });
}

export async function updateUserRole(
  userId: string,
  currentAdminId: string,
  role: "ADMIN" | "USER"
) {
  const utilisateur = await prisma.utilisateur.findUnique({
    where: { id: userId },
    select: { id: true, role: true, estActif: true },
  });
  if (!utilisateur) throw new DashboardError(404, "Utilisateur introuvable.");

  if (userId === currentAdminId && role !== "ADMIN") {
    throw new DashboardError(
      409,
      "Vous ne pouvez pas retirer votre propre rôle administrateur."
    );
  }

  if (utilisateur.role === "ADMIN" && role !== "ADMIN" && utilisateur.estActif) {
    const autresAdministrateursActifs = await prisma.utilisateur.count({
      where: { role: "ADMIN", estActif: true, id: { not: userId } },
    });
    if (autresAdministrateursActifs === 0) {
      throw new DashboardError(
        409,
        "Impossible de retirer le rôle du dernier administrateur actif."
      );
    }
  }

  return prisma.utilisateur.update({
    where: { id: userId },
    data: { role },
    select: {
      id: true,
      nom: true,
      prenom: true,
      email: true,
      role: true,
      estActif: true,
    },
  });
}

export async function updateUserStatus(
  userId: string,
  currentAdminId: string,
  estActif: boolean
) {
  const utilisateur = await prisma.utilisateur.findUnique({
    where: { id: userId },
    select: { id: true, role: true, estActif: true },
  });
  if (!utilisateur) throw new DashboardError(404, "Utilisateur introuvable.");

  if (userId === currentAdminId && !estActif) {
    throw new DashboardError(
      409,
      "Vous ne pouvez pas suspendre votre propre compte."
    );
  }

  if (utilisateur.role === "ADMIN" && utilisateur.estActif && !estActif) {
    const autresAdministrateursActifs = await prisma.utilisateur.count({
      where: { role: "ADMIN", estActif: true, id: { not: userId } },
    });
    if (autresAdministrateursActifs === 0) {
      throw new DashboardError(
        409,
        "Impossible de suspendre le dernier administrateur actif."
      );
    }
  }

  return prisma.utilisateur.update({
    where: { id: userId },
    data: { estActif },
    select: {
      id: true,
      nom: true,
      prenom: true,
      email: true,
      role: true,
      estActif: true,
    },
  });
}
