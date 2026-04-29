import { prisma } from "../config/database.js";
import type { CreateApprenticeInput } from "../validators/apprentice.validator.js";

export class ApprenticeService {
  static async create(input: CreateApprenticeInput, tenantId: string) {
    return prisma.apprentice.create({
      data: {
        ...input,
        dateNaissance: new Date(input.dateNaissance),
        tenantId,
      },
    });
  }

  static async findAllByTenant(tenantId: string) {
    return prisma.apprentice.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
    });
  }
}
