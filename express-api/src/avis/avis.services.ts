import { prisma } from "../config/prisma.js";
import type {
  CreateAvisInput,
  ListAvisQuery,
  UpdateAvisInput,
} from "./avis.schemas.js";

export async function createAvis(auteurId: string, input: CreateAvisInput) {
  if (auteurId === input.agriculteurId) {
    throw Object.assign(
      new Error("Vous ne pouvez pas publier un avis sur votre propre profil."),
      { statusCode: 400 }
    );
  }

  const agriculteur = await prisma.utilisateur.findUnique({
    where: { id: input.agriculteurId },
    select: { id: true, estActif: true, estAgriculteur: true },
  });

  if (!agriculteur || !agriculteur.estActif) {
    throw Object.assign(new Error("Agriculteur introuvable ou inactif."), {
      statusCode: 404,
    });
  }

  const existingAvis = await prisma.avis.findUnique({
    where: {
      auteurId_agriculteurId: {
        auteurId,
        agriculteurId: input.agriculteurId,
      },
    },
    select: { id: true },
  });

  if (existingAvis) {
    throw Object.assign(
      new Error("Vous avez déjà publié un avis pour cet agriculteur."),
      { statusCode: 409 }
    );
  }

  return prisma.$transaction(async (tx) => {
    const avis = await tx.avis.create({
      data: {
        note: input.note,
        commentaire: input.commentaire ?? null,
        auteurId,
        agriculteurId: input.agriculteurId,
      },
      include: {
        auteur: {
          select: { id: true, nom: true, prenom: true, photoUrl: true },
        },
        agriculteur: {
          select: { id: true, nom: true, prenom: true, photoUrl: true },
        },
      },
    });

    await tx.historique.create({
      data: {
        action: "AVIS_PUBLIE",
        details: `Avis (${input.note}/5) publié pour l'agriculteur ${input.agriculteurId}`,
        utilisateurId: auteurId,
      },
    });

    return avis;
  });
}

export async function listAvisByAgriculteur(
  agriculteurId: string,
  query: ListAvisQuery
) {
  const skip = (query.page - 1) * query.limit;

  const agriculteur = await prisma.utilisateur.findUnique({
    where: { id: agriculteurId },
    select: { id: true },
  });

  if (!agriculteur) {
    throw Object.assign(new Error("Agriculteur introuvable."), {
      statusCode: 404,
    });
  }

  const where = { agriculteurId };

  const [items, total, stats] = await Promise.all([
    prisma.avis.findMany({
      where,
      skip,
      take: query.limit,
      orderBy: { createdAt: "desc" },
      include: {
        auteur: {
          select: { id: true, nom: true, prenom: true, photoUrl: true },
        },
      },
    }),
    prisma.avis.count({ where }),
    prisma.avis.aggregate({
      where,
      _avg: { note: true },
      _count: { note: true },
    }),
  ]);

  const moyenneNote =
    stats._avg.note !== null ? Number(stats._avg.note.toFixed(2)) : null;

  return {
    items,
    resume: {
      moyenneNote,
      nombreAvis: stats._count.note,
    },
    pagination: {
      page: query.page,
      limit: query.limit,
      total,
      totalPages: Math.ceil(total / query.limit),
    },
  };
}

export async function updateAvis(
  id: string,
  userId: string,
  userRole: string,
  input: UpdateAvisInput
) {
  const existing = await prisma.avis.findUnique({ where: { id } });

  if (!existing) {
    throw Object.assign(new Error("Avis introuvable."), { statusCode: 404 });
  }

  if (existing.auteurId !== userId && userRole !== "ADMIN") {
    throw Object.assign(new Error("Accès interdit."), { statusCode: 403 });
  }

  return prisma.avis.update({
    where: { id },
    data: {
      ...(input.note !== undefined ? { note: input.note } : {}),
      ...(input.commentaire !== undefined
        ? { commentaire: input.commentaire }
        : {}),
    },
    include: {
      auteur: {
        select: { id: true, nom: true, prenom: true, photoUrl: true },
      },
      agriculteur: {
        select: { id: true, nom: true, prenom: true, photoUrl: true },
      },
    },
  });
}

export async function deleteAvis(id: string, userId: string, userRole: string) {
  const existing = await prisma.avis.findUnique({ where: { id } });

  if (!existing) {
    throw Object.assign(new Error("Avis introuvable."), { statusCode: 404 });
  }

  if (existing.auteurId !== userId && userRole !== "ADMIN") {
    throw Object.assign(new Error("Accès interdit."), { statusCode: 403 });
  }

  await prisma.avis.delete({ where: { id } });
}