import { Router } from "express";
import { requireAuth, requireRole } from "../auth/auth.middlewares.js";
import {
  createAdminController,
  getOverviewController,
  getUserController,
  listAnnoncesController,
  listUsersController,
  updateUserRoleController,
  updateUserStatusController,
} from "./dashboard.controllers.js";

const router = Router();

router.use(requireAuth, requireRole("ADMIN"));

router.get("/overview", getOverviewController);
router.get("/users", listUsersController);
router.get("/users/:id", getUserController);
router.patch("/users/:id/role", updateUserRoleController);
router.patch("/users/:id/status", updateUserStatusController);
router.post("/admins", createAdminController);
router.get("/annonces", listAnnoncesController);

export default router;
