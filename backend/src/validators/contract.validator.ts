import { z } from "zod";

export const createContractSchema = z.object({
  apprenticeId: z.string().uuid("ID apprenti invalide"),
  companyId: z.string().uuid("ID entreprise invalide"),
  dateDebut: z.string().date("Date de début invalide (YYYY-MM-DD)"),
  dateFin: z.string().date("Date de fin invalide (YYYY-MM-DD)"),
  dureeHebdomadaire: z
    .number()
    .positive("La durée hebdomadaire doit être positive")
    .max(48, "La durée hebdomadaire ne peut excéder 48h"),
  dureeFormationHeures: z
    .number()
    .int()
    .positive("La durée de formation doit être positive"),
  type: z.enum(["CDD", "CDI"]),
  nombreAnneesExecution: z
    .number()
    .int()
    .positive("Le nombre d'années doit être positif"),
  remunerationBruteMensuelle: z
    .number()
    .positive("La rémunération doit être positive"),
});

export type CreateContractInput = z.infer<typeof createContractSchema>;
