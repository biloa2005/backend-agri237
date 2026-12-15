import path from "node:path";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";

import authRouter from "./auth/auth.routes.js";
import annoncesRouter from "./annonces/annonces.routes.js";
import financesRouter from "./finances/finances.routes.js";
import avisRouter from "./avis/avis.routes.js";
import messagerieRouter from "./messagerie/messagerie.routes.js";
import chatbotRouter from "./chatbot/chatbot.routes.js";
import categoriesRouter from "./categories/categories.routes.js";
import profileRoutes from "./profile/profile.routes.js";
import passwordResetRoutes from './password-reset/password-reset.routes.js';
import dashboardRoutes from "./dashboard/dashboard.routes.js";

const app = express();

app.get("/", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173,http://127.0.0.1:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origine CORS non autorisée : ${origin}`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));

// Documentation Swagger
const swaggerPath = path.resolve(process.cwd(), "src", "docs", "swagger.yaml");
const swaggerDocument = YAML.load(swaggerPath);

if (!swaggerDocument?.openapi) {
  console.error("swagger.yaml introuvable ou invalide à :", swaggerPath);
} else {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
}

// Routes API
app.use("/api/auth", authRouter);
app.use("/api/annonces", annoncesRouter);
app.use("/api/finances", financesRouter);
app.use("/api/avis", avisRouter);
app.use("/api/conversations", messagerieRouter);
app.use("/api/chatbot", chatbotRouter);
app.use("/api/categories", categoriesRouter);
app.use("/api/profile", profileRoutes);
app.use('/api/password-reset', passwordResetRoutes);
app.use("/api/dashboard", dashboardRoutes);

export default app;