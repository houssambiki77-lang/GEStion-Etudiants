import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import etudiantRoutes from "./routes/etudiants.js";
import { notFound, errorHandler } from "./middleware/errors.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/etudiants", etudiantRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
