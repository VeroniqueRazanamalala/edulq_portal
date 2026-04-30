export const SMIC_2025 = 1801.80;

export interface SalaryInfo {
  percentage: number;
  minSalary: number;
}

/**
 * Calcule la rémunération minimale légale d'un apprenti.
 * @param age Âge de l'apprenti à la date de début du contrat.
 * @param year Année d'exécution du contrat (1, 2 ou 3).
 * @returns {SalaryInfo} Pourcentage du SMIC et montant en euros.
 */
export function calculateApprenticeSalary(age: number, year: number): SalaryInfo {
  let percentage = 0;

  if (age < 18) {
    if (year === 1) percentage = 27;
    else if (year === 2) percentage = 39;
    else percentage = 55;
  } else if (age >= 18 && age <= 20) {
    if (year === 1) percentage = 43;
    else if (year === 2) percentage = 51;
    else percentage = 67;
  } else if (age >= 21 && age <= 25) {
    if (year === 1) percentage = 53;
    else if (year === 2) percentage = 61;
    else percentage = 78;
  } else {
    // 26 ans et plus
    percentage = 100;
  }

  return {
    percentage,
    minSalary: Math.round((SMIC_2025 * percentage) / 100 * 100) / 100,
  };
}

/**
 * Calcule l'âge d'une personne à une date donnée.
 */
export function calculateAge(birthDate: Date, referenceDate: Date): number {
  let age = referenceDate.getFullYear() - birthDate.getFullYear();
  const m = referenceDate.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && referenceDate.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}
