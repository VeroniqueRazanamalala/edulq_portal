import { prisma } from "../config/database.js";
import { AppError } from "../utils/AppError.js";
import { calculateAge, calculateApprenticeSalary } from "../utils/salary.js";
import type { CreateContractInput } from "../validators/contract.validator.js";

export class ContractService {
  static async create(input: CreateContractInput, tenantId: string) {
    // Verify apprentice belongs to the same tenant
    const apprentice = await prisma.apprentice.findFirst({
      where: { id: input.apprenticeId, tenantId },
    });
    if (!apprentice) {
      throw new AppError("Apprenti introuvable", 404);
    }

    // Verify company belongs to the same tenant
    const company = await prisma.company.findFirst({
      where: { id: input.companyId, tenantId },
    });
    if (!company) {
      throw new AppError("Entreprise introuvable", 404);
    }

    // --- Business Validations (Annexe B) ---
    const dateDebut = new Date(input.dateDebut);
    const ageAtStart = calculateAge(new Date(apprentice.dateNaissance), dateDebut);

    // Cas n°3 : Hors limites (> 30 ans)
    if (ageAtStart >= 30) {
      throw new AppError(
        `L'âge maximal pour l'apprentissage est de 29 ans révolus (30 ans moins un jour). L'apprenti a ${ageAtStart} ans. Exceptions possibles : travailleur handicapé (RQTH), sportif de haut niveau, ou projet de création d'entreprise.`,
        400
      );
    }

    // Cas n°1 : Salaire minimum légal
    const salaryInfo = calculateApprenticeSalary(ageAtStart, input.nombreAnneesExecution);
    if (input.remunerationBruteMensuelle < salaryInfo.minSalary) {
      throw new AppError(
        `Rémunération insuffisante. Le minimum légal pour un apprenti de ${ageAtStart} ans en année ${input.nombreAnneesExecution} est de ${salaryInfo.percentage}% du SMIC, soit ${salaryInfo.minSalary} €.`,
        400
      );
    }

    return prisma.contract.create({
      data: {
        ...input,
        dateDebut,
        dateFin: new Date(input.dateFin),
        tenantId,
      },
      include: {
        apprentice: true,
        company: true,
      },
    });
  }

  static async findById(id: string, tenantId: string) {
    const contract = await prisma.contract.findFirst({
      where: { id, tenantId },
      include: {
        apprentice: true,
        company: true,
        tenant: true,
      },
    });

    if (!contract) {
      throw new AppError("Contrat introuvable", 404);
    }

    return contract;
  }

  static async validate(id: string, tenantId: string) {
    const contract = await prisma.contract.findFirst({
      where: { id, tenantId },
    });

    if (!contract) {
      throw new AppError("Contrat introuvable", 404);
    }

    if (contract.statut !== "BROUILLON") {
      throw new AppError(
        "Seul un contrat en brouillon peut être validé",
        400
      );
    }

    return prisma.contract.update({
      where: { id },
      data: { statut: "VALIDE" },
      include: {
        apprentice: true,
        company: true,
      },
    });
  }
  static async findAllByTenant(tenantId: string) {
    return prisma.contract.findMany({
      where: { tenantId },
      include: {
        apprentice: true,
        company: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }
}
