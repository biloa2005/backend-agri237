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

const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);
app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));

// Documentation Swagger
const swaggerDocument = YAML.load(
  path.resolve(process.cwd(), "src", "docs", "swagger.yaml")
);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
const swaggerPath = path.resolve(process.cwd(), "src", "docs", "swagger.yaml");


if (!swaggerDocument?.openapi) {
  console.error("swagger.yaml introuvable ou invalide à :", swaggerPath);
}

// Routes API
app.use("/api/auth", authRouter);
app.use("/api/annonces", annoncesRouter);
app.use("/api/finances", financesRouter);
app.use("/api/avis", avisRouter);
app.use("/api/conversations", messagerieRouter);
app.use("/api/chatbot", chatbotRouter);

export default app;