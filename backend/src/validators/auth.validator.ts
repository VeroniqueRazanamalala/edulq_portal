import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(1, "Mot de passe requis"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(6, "Le mot de passe doit faire au moins 6 caractères"),
  tenantId: z.string().uuid("ID de tenant invalide"),
  role: z.enum(["ADMIN", "GESTIONNAIRE", "LECTEUR"]).default("GESTIONNAIRE"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
