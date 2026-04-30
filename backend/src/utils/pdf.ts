import PDFDocument from "pdfkit";
import type { Response } from "express";

interface ContractPdfData {
  contract: {
    id: string;
    dateDebut: Date;
    dateFin: Date;
    dureeHebdomadaire: unknown;
    type: string;
    nombreAnneesExecution: number;
    remunerationBruteMensuelle: unknown;
    statut: string;
  };
  apprentice: {
    civilite: string;
    nom: string;
    prenom: string;
    dateNaissance: Date;
    nir: string | null;
    adresseRue: string;
    adresseCodePostal: string;
    adresseVille: string;
    niveauDiplomePrepare: string;
  };
  company: {
    raisonSociale: string;
    siret: string;
    codeNaf: string;
    conventionCollective: string;
    effectif: number;
    opcoRattachement: string;
    adresseRue: string;
    adresseCodePostal: string;
    adresseVille: string;
  };
  tenant: {
    raisonSociale: string;
    siret: string;
    numeroDeclarationActivite: string;
  };
}

export function generateContractPdf(data: ContractPdfData, res: Response) {
  const doc = new PDFDocument({ size: "A4", margin: 50 });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `inline; filename=contrat-${data.contract.id}.pdf`
  );

  doc.pipe(res);

  // ── Header ──
  doc
    .fontSize(18)
    .font("Helvetica-Bold")
    .text("CONTRAT D'APPRENTISSAGE", { align: "center" });
  doc
    .fontSize(10)
    .font("Helvetica")
    .text("(Cerfa FA 13)", { align: "center" });
  doc.moveDown(2);

  // ── CFA / Organisme de formation ──
  doc.fontSize(12).font("Helvetica-Bold").text("Organisme de formation (CFA)");
  doc.fontSize(10).font("Helvetica");
  doc.text(`Raison sociale : ${data.tenant.raisonSociale}`);
  doc.text(`SIRET : ${data.tenant.siret}`);
  doc.text(
    `N° de déclaration d'activité : ${data.tenant.numeroDeclarationActivite}`
  );
  doc.moveDown();

  // ── Employeur ──
  doc.fontSize(12).font("Helvetica-Bold").text("Employeur");
  doc.fontSize(10).font("Helvetica");
  doc.text(`Raison sociale : ${data.company.raisonSociale}`);
  doc.text(`SIRET : ${data.company.siret}`);
  doc.text(`Code NAF : ${data.company.codeNaf}`);
  doc.text(`Convention collective : ${data.company.conventionCollective}`);
  doc.text(`Effectif : ${data.company.effectif}`);
  doc.text(`OPCO : ${data.company.opcoRattachement}`);
  doc.text(
    `Adresse : ${data.company.adresseRue}, ${data.company.adresseCodePostal} ${data.company.adresseVille}`
  );
  doc.moveDown();

  // ── Apprenti ──
  doc.fontSize(12).font("Helvetica-Bold").text("Apprenti(e)");
  doc.fontSize(10).font("Helvetica");
  doc.text(
    `${data.apprentice.civilite} ${data.apprentice.prenom} ${data.apprentice.nom}`
  );
  doc.text(
    `Date de naissance : ${new Date(data.apprentice.dateNaissance).toLocaleDateString("fr-FR")}`
  );
  if (data.apprentice.nir) {
    doc.text(`NIR : ${data.apprentice.nir}`);
  }
  doc.text(
    `Adresse : ${data.apprentice.adresseRue}, ${data.apprentice.adresseCodePostal} ${data.apprentice.adresseVille}`
  );
  doc.text(
    `Diplôme préparé : ${data.apprentice.niveauDiplomePrepare.replace(/_/g, " ")}`
  );
  doc.moveDown();

  // ── Contrat ──
  doc.fontSize(12).font("Helvetica-Bold").text("Contrat");
  doc.fontSize(10).font("Helvetica");
  doc.text(`Type : ${data.contract.type}`);
  doc.text(
    `Date de début : ${new Date(data.contract.dateDebut).toLocaleDateString("fr-FR")}`
  );
  doc.text(
    `Date de fin : ${new Date(data.contract.dateFin).toLocaleDateString("fr-FR")}`
  );
  doc.text(`Durée hebdomadaire : ${data.contract.dureeHebdomadaire}h`);
  doc.text(
    `Nombre d'années d'exécution : ${data.contract.nombreAnneesExecution}`
  );
  doc.text(
    `Rémunération brute mensuelle : ${data.contract.remunerationBruteMensuelle} €`
  );
  doc.text(`Statut : ${data.contract.statut}`);

  // ── Signatures ──
  doc.fontSize(12).font("Helvetica-Bold").fillColor("black").text("Signatures");
  doc.moveDown();
  doc.fontSize(10).font("Helvetica");

  const y = doc.y;
  doc.text("L'employeur :", 50, y);
  doc.text("L'apprenti(e) :", 300, y);

  // ── Footer ──
  const bottom = doc.page.height - 40;
  doc
    .fontSize(8)
    .font("Helvetica")
    .fillColor("gray")
    .text(
      `Document généré par ${data.tenant.raisonSociale} (SIRET: ${data.tenant.siret}) le ${new Date().toLocaleDateString("fr-FR")} - Plateforme Edulq`,
      50,
      bottom,
      { align: "center", width: doc.page.width - 100 }
    );

  doc.end();
}
