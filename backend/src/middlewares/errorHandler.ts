import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import { ZodError } from "zod";

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  // Zod validation errors
  if (err instanceof ZodError) {
    const issues = err.issues || (err as any).errors || [];

    res.status(400).json({
      status: "error",
      message: "Données invalides",
      errors: issues.map((e: any) => ({
        field: e.path.join("."),
        message: e.message,
      })),
    });
    return;
  }

  // Known operational errors
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
    return;
  }

  // Unknown errors
  console.error("Unexpected error:", err);
  res.status(500).json({
    status: "error",
    message: "Erreur interne du serveur",
  });
}
