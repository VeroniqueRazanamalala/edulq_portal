import { z } from "zod";

export const createApprenticeSchema = z.object({
  civilite: z.enum(["M.", "Mme"]),
  nom: z.string().min(1, "Nom requis"),
  prenom: z.string().min(1, "Prénom requis"),
  sexe: z.enum(["M", "F"]),
  dateNaissance: z.string().date("Date de naissance invalide (YYYY-MM-DD)"),
  lieuNaissance: z.string().min(1, "Lieu de naissance requis"),
  nationalite: z.string().min(1, "Nationalité requise"),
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
  derniereClasseSuivie: z.string().min(1, "Dernière classe suivie requise"),
});

export type CreateApprenticeInput = z.infer<typeof createApprenticeSchema>;
