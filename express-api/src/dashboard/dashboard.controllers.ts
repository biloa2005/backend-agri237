import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { listAnnoncesQuerySchema } from "../annonces/annonces.schemas.js";
import {
  createAdminSchema,
  listUsersQuerySchema,
  updateUserRoleSchema,
  updateUserStatusSchema,
} from "./dashboard.schemas.js";
import {
  createAdmin,
  DashboardError,
  getDashboardAnnonces,
  getDashboardOverview,
  getDashboardUser,
  getDashboardUsers,
  updateUserRole,
  updateUserStatus,
} from "./dashboard.services.js";

function handleError(error: unknown, res: Response, next: NextFunction) {
  if (error instanceof DashboardError) {
    return res.status(error.statusCode).json({ message: error.message });
  }
  if (error instanceof ZodError) {
    return res.status(400).json({
      message: "Données invalides",
      errors: error.flatten().fieldErrors,
    });
  }
  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "P2002"
  ) {
    return res
      .status(409)
      .json({ message: "Cette adresse email est déjà utilisée." });
  }
  return next(error);
}

export async function getOverviewController(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    res.status(200).json({ data: await getDashboardOverview() });
  } catch (error) {
    handleError(error, res, next);
  }
}

export async function listUsersController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = listUsersQuerySchema.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({
        message: "Filtres utilisateurs invalides",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }
    res.status(200).json(await getDashboardUsers(parsed.data));
  } catch (error) {
    handleError(error, res, next);
  }
}

export async function getUserController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    res.status(200).json({
      data: await getDashboardUser(String(req.params.id)),
    });
  } catch (error) {
    handleError(error, res, next);
  }
}

export async function listAnnoncesController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = listAnnoncesQuerySchema.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({
        message: "Filtres d'annonces invalides",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }
    res.status(200).json(await getDashboardAnnonces(parsed.data));
  } catch (error) {
    handleError(error, res, next);
  }
}

export async function createAdminController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = createAdminSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        message: "Données de l'administrateur invalides",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }
    res.status(201).json({
      message: "Administrateur créé avec succès.",
      data: await createAdmin(parsed.data),
    });
  } catch (error) {
    handleError(error, res, next);
  }
}

export async function updateUserRoleController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = updateUserRoleSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        message: "Rôle invalide",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }
    res.status(200).json({
      message: "Rôle utilisateur mis à jour.",
      data: await updateUserRole(
        String(req.params.id),
        req.user!.id,
        parsed.data.role
      ),
    });
  } catch (error) {
    handleError(error, res, next);
  }
}

export async function updateUserStatusController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = updateUserStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        message: "Statut utilisateur invalide",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }
    res.status(200).json({
      message: parsed.data.estActif
        ? "Compte utilisateur réactivé."
        : "Compte utilisateur suspendu.",
      data: await updateUserStatus(
        String(req.params.id),
        req.user!.id,
        parsed.data.estActif
      ),
    });
  } catch (error) {
    handleError(error, res, next);
  }
}
