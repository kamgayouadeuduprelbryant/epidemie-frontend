export interface Hopital {
  id: number;
  nom: string;
  localisation: string;
  capacite: number;
  placesRestantes: number;
  dateCreation: string;
  dateDerniereModification: string;
}

export interface HopitalRequest {
  nom: string;
  localisation: string;
  capacite: number;
}