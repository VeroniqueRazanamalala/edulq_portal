export type Role = 'GESTIONNAIRE' | 'ADMIN';

export type DiplomaLevel = 
  | 'CAP_BEP' 
  | 'BAC' 
  | 'BAC_PLUS_2' 
  | 'BAC_PLUS_3' 
  | 'BAC_PLUS_5' 
  | 'BAC_PLUS_8';

export type ContractType = 'CDD' | 'CDI';

export type ContractStatus = 'BROUILLON' | 'VALIDE' | 'ANNULE';

export interface Tenant {
  id: string;
  raisonSociale: string;
  siret: string;
  numeroDeclarationActivite: string;
  adresseRue: string;
  adresseCodePostal: string;
  adresseVille: string;
  identifiantInterne: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  role: Role;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Apprentice {
  id: string;
  civilite: string;
  nom: string;
  prenom: string;
  sexe: string;
  dateNaissance: string;
  lieuNaissance: string;
  nationalite: string;
  nir?: string;
  adresseRue: string;
  adresseCodePostal: string;
  adresseVille: string;
  niveauDiplomePrepare: DiplomaLevel;
  derniereClasseSuivie: string;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Company {
  id: string;
  raisonSociale: string;
  siret: string;
  codeNaf: string;
  conventionCollective: string;
  effectif: number;
  opcoRattachement: string;
  adresseRue: string;
  adresseCodePostal: string;
  adresseVille: string;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Contract {
  id: string;
  apprenticeId: string;
  companyId: string;
  dateDebut: string;
  dateFin: string;
  dureeHebdomadaire: number;
  dureeFormationHeures: number;
  type: ContractType;
  nombreAnneesExecution: number;
  remunerationBruteMensuelle: number;
  statut: ContractStatus;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
  apprentice?: Apprentice;
  company?: Company;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface ApiResponse<T> {
  status: string;
  data: T;
}
