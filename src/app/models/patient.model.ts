export interface Patient {
  id: number;
  nom: string;
  prenom: string;
  localisation: string;
  dateCreation: string;
  dateDerniereModification: string;
}

export interface PatientRequest {
  nom: string;
  prenom: string;
  localisation: string;
}