import express from "express";
import cors from "cors";
import { authenticate } from "./middlewares/auth.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import authRoutes from "./routes/auth.routes.js";
import apprenticeRoutes from "./routes/apprentice.routes.js";
import companyRoutes from "./routes/company.routes.js";
import contractRoutes from "./routes/contract.routes.js";

const app = express();

// ── Global middlewares ──
app.use(cors());
app.use(express.json());

// ── Public routes ──
app.use("/auth", authRoutes);

// ── Protected routes (JWT required) ──
app.use(authenticate);
app.use("/apprentices", apprenticeRoutes);
app.use("/companies", companyRoutes);
app.use("/contracts", contractRoutes);

// ── Error handling ──
app.use(errorHandler);

export default app;
