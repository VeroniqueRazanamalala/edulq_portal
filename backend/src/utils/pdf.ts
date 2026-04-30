import PDFDocument from "pdfkit";
import type { Response } from "express";
import { calculateAge, calculateApprenticeSalary } from "./salary.js";

interface ContractPdfData {
  contract: {
    id: string;
    dateDebut: Date;
    dateFin: Date;
    dureeHebdomadaire: number;
    dureeFormationHeures: number;
    type: string;
    nombreAnneesExecution: number;
    remunerationBruteMensuelle: number;
    statut: string;
  };
  apprentice: {
    civilite: string;
    nom: string;
    prenom: string;
    sexe: string;
    dateNaissance: Date;
    lieuNaissance: string;
    nationalite: string;
    nir: string | null;
    adresseRue: string;
    adresseCodePostal: string;
    adresseVille: string;
    niveauDiplomePrepare: string;
    derniereClasseSuivie: string;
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
    .text("Annexe A — Modèle de Cerfa simplifié", { align: "center" });
  doc
    .fontSize(10)
    .font("Helvetica")
    .text("(Contrat d'Apprentissage)", { align: "center" });
  doc.moveDown(2);

  // ── Section 1 : Employeur ──
  renderHeader(doc, "Section 1 — Employeur");
  doc.fontSize(10).font("Helvetica");
  doc.text(`Raison sociale : ${data.company.raisonSociale}`);
  doc.text(`SIRET : ${data.company.siret}`);
  doc.text(`Code NAF / APE : ${data.company.codeNaf}`);
  doc.text(`Adresse : ${data.company.adresseRue}, ${data.company.adresseCodePostal} ${data.company.adresseVille}`);
  doc.text(`Convention collective : ${data.company.conventionCollective}`);
  doc.text(`Effectif global de l'entreprise : ${data.company.effectif}`);
  doc.text(`OPCO de rattachement : ${data.company.opcoRattachement}`);
  doc.moveDown();

  // ── Section 2 : Apprenti ──
  renderHeader(doc, "Section 2 — Apprenti");
  doc.fontSize(10).font("Helvetica");
  doc.text(`Nom : ${data.apprentice.nom.toUpperCase()}`);
  doc.text(`Prénoms : ${data.apprentice.prenom}`);
  doc.text(`Date et lieu de naissance : ${new Date(data.apprentice.dateNaissance).toLocaleDateString("fr-FR")} à ${data.apprentice.lieuNaissance}`);
  doc.text(`Sexe : ${data.apprentice.sexe}`);
  doc.text(`Nationalité : ${data.apprentice.nationalite}`);
  doc.text(`Adresse complète : ${data.apprentice.adresseRue}, ${data.apprentice.adresseCodePostal} ${data.apprentice.adresseVille}`);
  doc.text(`Dernier diplôme obtenu : ${data.apprentice.niveauDiplomePrepare.replace(/_/g, " ")}`);
  doc.text(`Dernière classe suivie : ${data.apprentice.derniereClasseSuivie}`);
  doc.moveDown();

  // ── Section 3 : Contrat ──
  renderHeader(doc, "Section 3 — Contrat");
  doc.fontSize(10).font("Helvetica");
  doc.text(`Type de contrat : ${data.contract.type === 'CDD' ? 'CDD pour la durée de la formation' : 'CDI à objet défini'}`);
  doc.text(`Date de début du contrat : ${new Date(data.contract.dateDebut).toLocaleDateString("fr-FR")}`);
  doc.text(`Date de fin du contrat : ${new Date(data.contract.dateFin).toLocaleDateString("fr-FR")}`);
  doc.text(`Durée hebdomadaire de travail : ${data.contract.dureeHebdomadaire}h`);
  
  // Calculs salariaux
  const ageAtStart = calculateAge(new Date(data.apprentice.dateNaissance), new Date(data.contract.dateDebut));
  const salaryInfo = calculateApprenticeSalary(ageAtStart, data.contract.nombreAnneesExecution);

  doc.text(`Rémunération brute mensuelle (saisie) : ${data.contract.remunerationBruteMensuelle} €`);
  doc.text(`Pourcentage du SMIC appliqué (calculé) : ${salaryInfo.percentage}%`);
  doc.text(`Rémunération minimale légale (calculée) : ${salaryInfo.minSalary} €`);
  doc.moveDown();

  // ── Section 4 : Formation ──
  renderHeader(doc, "Section 4 — Formation");
  doc.fontSize(10).font("Helvetica");
  doc.text(`Diplôme préparé : ${data.apprentice.niveauDiplomePrepare.replace(/_/g, " ")}`);
  doc.text(`Niveau de la certification : ${data.apprentice.niveauDiplomePrepare}`);
  doc.text(`Durée totale de la formation en heures : ${data.contract.dureeFormationHeures}h`);
  doc.text(`CFA dispensant la formation : ${data.tenant.raisonSociale}`);
  doc.moveDown(2);

  // ── Signatures ──
  doc.fontSize(12).font("Helvetica-Bold").text("Signatures", { underline: true });
  doc.moveDown();
  doc.fontSize(10).font("Helvetica");
  const currentY = doc.y;
  doc.text("L'employeur (Cachet et signature) :", 50, currentY);
  doc.text("L'apprenti(e) (ou représentant légal) :", 300, currentY);

  // ── Footer ──
  const bottom = doc.page.height - 50;
  doc
    .fontSize(8)
    .font("Helvetica-Oblique")
    .fillColor("gray")
    .text(
      `Document généré par EduIQ — Test technique le ${new Date().toLocaleDateString("fr-FR")}`,
      50,
      bottom - 15,
      { align: "center", width: doc.page.width - 100 }
    );
  doc.text(
    `Identifiant du contrat : ${data.contract.id}`,
    50,
    bottom,
    { align: "center", width: doc.page.width - 100 }
  );

  doc.end();
}

function renderHeader(doc: PDFKit.PDFDocument, text: string) {
  doc
    .fontSize(12)
    .font("Helvetica-Bold")
    .fillColor("#1e293b") // Slate 800
    .text(text)
    .moveDown(0.5);
  
  const y = doc.y - 5;
  doc
    .moveTo(50, y)
    .lineTo(550, y)
    .stroke("#e2e8f0"); // Slate 200
  
  doc.fillColor("black").font("Helvetica").moveDown(0.5);
}
