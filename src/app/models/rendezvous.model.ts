export interface RendezVous {
  id: number;
  patientId: number;
  patientNomComplet: string;
  patientLocalisation: string;
  hopitalId: number;
  hopitalNom: string;
  hopitalLocalisation: string;
  date: string;   // format YYYY-MM-DD
  heure: string;  // format HH:mm
  statut: 'CONFIRME' | 'ANNULE';
  dateCreation: string;
  dateDerniereModification: string;
}

export interface RendezVousRequest {
  patientId: number;
  hopitalId: number;
  date: string;
  heure: string;
}

export interface Statistiques {
  nombrePatients: number;
  nombreHopitaux: number;
  nombreRendezVous: number;
}