import express from "express";
import cors from "cors";
import helmet from "helmet";
import authRouter from "./auth/auth.routes.js"; // adaptez le chemin selon votre dossier

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "API Express opérationnelle",
    status: "success",
  });
});

app.get("/api", (_req, res) => {
  res.json({
    message: "Bienvenue sur l'API",
    status: "success",
  });
});

app.use("/api/auth", authRouter);

export default app;