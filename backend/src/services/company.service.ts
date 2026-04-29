import { prisma } from "../config/database.js";
import type { CreateCompanyInput } from "../validators/company.validator.js";

export class CompanyService {
  static async create(input: CreateCompanyInput, tenantId: string) {
    return prisma.company.create({
      data: {
        ...input,
        tenantId,
      },
    });
  }

  static async findAllByTenant(tenantId: string) {
    return prisma.company.findMany({
      where: { tenantId },
      orderBy: { raisonSociale: "asc" },
    });
  }
}
