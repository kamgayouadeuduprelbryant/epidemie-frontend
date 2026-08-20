import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HopitalForm } from './hopital-form/hopital-form';
import { HopitalList } from './hopital-list/hopital-list';
import { PatientForm } from './patient-form/patient-form';
import { PatientList } from './patient-list/patient-list';
import { Dashboard } from './dashboard/dashboard';
import { RendezvousList } from './rendezvous-list/rendezvous-list';
import { RendezvousForm } from './rendezvous-form/rendezvous-form';
import { RendezVous } from './models/rendezvous.model';
type Onglet = 'dashboard' | 'hopitaux' | 'patients' | 'rendezvous';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule,
    HopitalForm,
    HopitalList,
    PatientForm,
    PatientList,
    RendezvousList,
    RendezvousForm,
    Dashboard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('epidemie');
   ongletActif: Onglet = 'dashboard';

  // Compteur incremente a chaque action reussie : force les listes/le dashboard a se recharger
  compteurRafraichissement = 0;

  rendezVousAModifier: RendezVous | null = null;

  changerOnglet(onglet: Onglet): void {
    this.ongletActif = onglet;
  }

  surAction(): void {
    this.compteurRafraichissement++;
  }

  surModifierDemande(rdv: RendezVous): void {
    this.rendezVousAModifier = rdv;
    this.ongletActif = 'rendezvous';
  }

  surAnnulerModification(): void {
    this.rendezVousAModifier = null;
  }

  surRendezVousEnregistre(): void {
    this.rendezVousAModifier = null;
    this.surAction();
  }
}
