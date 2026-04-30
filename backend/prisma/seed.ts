import { PrismaClient } from "../generated/prisma/client.js";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // 1. Create a Tenant
  const tenant = await prisma.tenant.upsert({
    where: { identifiantInterne: "EDULQ_DEMO" },
    update: {},
    create: {
      raisonSociale: "Edulq Formation",
      siret: "12345678901234",
      numeroDeclarationActivite: "11750000000",
      adresseRue: "123 Rue de la Formation",
      adresseCodePostal: "75001",
      adresseVille: "Paris",
      identifiantInterne: "EDULQ_DEMO",
    },
  });

  console.log(`✅ Tenant created: ${tenant.raisonSociale}`);

  // 2. Create a User
  const passwordHash = await bcrypt.hash("password123", 10);
  const user = await prisma.user.upsert({
    where: { email: "admin@edulq.fr" },
    update: {},
    create: {
      email: "admin@edulq.fr",
      passwordHash: passwordHash,
      role: "ADMIN",
      tenantId: tenant.id,
    },
  });

  console.log(`✅ User created: ${user.email}`);

  // 3. Create a Company
  const company = await prisma.company.upsert({
    where: { siret: "98765432109876" },
    update: {},
    create: {
      raisonSociale: "Tech Solutions SAS",
      siret: "98765432109876",
      codeNaf: "6201Z",
      conventionCollective: "Syntec",
      effectif: 50,
      opcoRattachement: "Atlas",
      adresseRue: "45 Avenue de l'Innovation",
      adresseCodePostal: "69002",
      adresseVille: "Lyon",
      tenantId: tenant.id,
    },
  });

  console.log(`✅ Company created: ${company.raisonSociale}`);

  // 4. Create an Apprentice
  const apprentice = await prisma.apprentice.create({
    data: {
      civilite: "M.",
      nom: "Dupont",
      prenom: "Jean",
      sexe: "M",
      dateNaissance: new Date("2000-05-15"),
      lieuNaissance: "Lyon",
      nationalite: "Française",
      nir: "100057500100155",
      adresseRue: "8 Rue des Apprentis",
      adresseCodePostal: "69003",
      adresseVille: "Lyon",
      niveauDiplomePrepare: "BAC_PLUS_3",
      derniereClasseSuivie: "Bac Pro Systèmes Numériques",
      tenantId: tenant.id,
    },
  });

  console.log(`✅ Apprentice created: ${apprentice.prenom} ${apprentice.nom}`);

  // 5. Create a Contract
  const contract = await prisma.contract.create({
    data: {
      apprenticeId: apprentice.id,
      companyId: company.id,
      dateDebut: new Date("2024-09-01"),
      dateFin: new Date("2025-08-31"),
      dureeHebdomadaire: 35.00,
      dureeFormationHeures: 450,
      type: "CDD",
      nombreAnneesExecution: 1,
      remunerationBruteMensuelle: 1500.00,
      statut: "BROUILLON",
      tenantId: tenant.id,
    },
  });

  console.log(`✅ Contract created for ${apprentice.prenom} with ${company.raisonSociale}`);

  console.log("✨ Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
