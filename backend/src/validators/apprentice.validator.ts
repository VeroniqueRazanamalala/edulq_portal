import { z } from "zod";

export const createApprenticeSchema = z.object({
  civilite: z.enum(["M.", "Mme"]),
  nom: z.string().min(1, "Nom requis"),
  prenom: z.string().min(1, "Prénom requis"),
  dateNaissance: z.string().date("Date de naissance invalide (YYYY-MM-DD)"),
  nir: z.string().optional().nullable(),
  adresseRue: z.string().min(1, "Adresse requise"),
  adresseCodePostal: z.string().min(3, "Code postal invalide"),
  adresseVille: z.string().min(1, "Ville requise"),
  niveauDiplomePrepare: z.enum([
    "CAP_BEP",
    "BAC",
    "BAC_PLUS_2",
    "BAC_PLUS_3",
    "BAC_PLUS_5",
    "BAC_PLUS_8",
  ]),
});

export type CreateApprenticeInput = z.infer<typeof createApprenticeSchema>;
