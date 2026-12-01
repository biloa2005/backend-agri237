import path from "node:path";
import express from "express";
import cors from "cors";
import helmet from "helmet";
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

app.use("/api/auth", authRouter);
app.use("/api/annonces", annoncesRouter);
app.use("/api/finances", financesRouter);
app.use("/api/avis", avisRouter);
app.use("/api/conversations", messagerieRouter);

app.use("/api/chatbot", chatbotRouter);

export default app;