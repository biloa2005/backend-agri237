import type { Request, Response } from "express";
import { updateProfileSchema } from "./profile.schema.js";
import { getProfileById, updateProfileById } from "./profile.service.js";

export async function getMyProfile(req: Request, res: Response) {
  try {
    const userId = (req as Request & { user?: { id: string } }).user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Non authentifié" });
    }

    const user = await getProfileById(userId);
    if (!user) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }

    return res.status(200).json({ data: user });
  } catch (error) {
    console.error("Erreur getMyProfile:", error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
}

export async function updateMyProfile(req: Request, res: Response) {
  try {
    const userId = (req as Request & { user?: { id: string } }).user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Non authentifié" });
    }

    const parsed = updateProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: "Données invalides",
        errors: parsed.error.flatten().fieldErrors,
      });
    }

    if (Object.keys(parsed.data).length === 0) {
      return res.status(400).json({ message: "Aucun champ à mettre à jour" });
    }

    const updated = await updateProfileById(userId, parsed.data);
    return res.status(200).json({
      message: "Profil mis à jour avec succès",
      data: updated,
    });
  } catch (error) {
    console.error("Erreur updateMyProfile:", error);
    return res.status(500).json({ message: "Erreur lors de la mise à jour du profil" });
  }
}