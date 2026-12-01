import { Router } from "express";
import { requireAuth } from "../auth/auth.middlewares.js";
import {
  createAvisController,
  deleteAvisController,
  listAvisByAgriculteurController,
  updateAvisController,
} from "./avis.controllers.js";

const router = Router();

// Consulter les avis et la note moyenne d'un agriculteur
router.get("/agriculteur/:agriculteurId", listAvisByAgriculteurController);

// Routes authentifiées
router.post("/", requireAuth, createAvisController);
router.patch("/:id", requireAuth, updateAvisController);
router.delete("/:id", requireAuth, deleteAvisController);

export default router;