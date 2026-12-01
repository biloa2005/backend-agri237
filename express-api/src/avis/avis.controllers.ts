import type { NextFunction, Request, Response } from "express";
import {
  createAvisSchema,
  listAvisQuerySchema,
  updateAvisSchema,
} from "./avis.schemas.js";
import {
  createAvis,
  deleteAvis,
  listAvisByAgriculteur,
  updateAvis,
} from "./avis.services.js";

export async function createAvisController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = createAvisSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        message: "Données d'avis invalides",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const avis = await createAvis(req.user!.id, parsed.data);
    res.status(201).json({ avis });
  } catch (error) {
    next(error);
  }
}

export async function listAvisByAgriculteurController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = listAvisQuerySchema.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({
        message: "Paramètres de pagination invalides",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const result = await listAvisByAgriculteur(
      String(req.params.agriculteurId),
      parsed.data
    );
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function updateAvisController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = updateAvisSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        message: "Données de mise à jour invalides",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const { id: userId, role } = req.user!;
    const avis = await updateAvis(
      String(req.params.id),
      userId,
      role,
      parsed.data
    );
    res.status(200).json({ avis });
  } catch (error) {
    next(error);
  }
}

export async function deleteAvisController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { id: userId, role } = req.user!;
    await deleteAvis(String(req.params.id), userId, role);
    res.status(200).json({ message: "Avis supprimé avec succès" });
  } catch (error) {
    next(error);
  }
}