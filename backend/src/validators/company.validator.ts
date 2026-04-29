import { z } from "zod";

export const createCompanySchema = z.object({
  raisonSociale: z.string().min(1, "Raison sociale requise"),
  siret: z.string().length(14, "Le SIRET doit contenir 14 caractères"),
  codeNaf: z.string().min(1, "Code NAF requis"),
  conventionCollective: z.string().min(1, "Convention collective requise"),
  effectif: z.number().int().positive("L'effectif doit être positif"),
  opcoRattachement: z.string().min(1, "OPCO de rattachement requis"),
  adresseRue: z.string().min(1, "Adresse requise"),
  adresseCodePostal: z.string().min(3, "Code postal invalide"),
  adresseVille: z.string().min(1, "Ville requise"),
});

export type CreateCompanyInput = z.infer<typeof createCompanySchema>;
