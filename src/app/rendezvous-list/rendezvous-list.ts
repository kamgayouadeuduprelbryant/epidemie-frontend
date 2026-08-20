import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { RendezVous } from '../models/rendezvous.model';
import { RendezVousService } from '../services/rendezvous.service';

@Component({
  imports: [CommonModule],
  selector: 'app-rendezvous-list',
  styleUrl: './rendezvous-list.css',
  templateUrl: './rendezvous-list.html',
})
export class RendezvousList implements OnChanges{
   @Input() rafraichir = 0;
  @Output() modifierDemande = new EventEmitter<RendezVous>();
  @Output() rendezVousAnnule = new EventEmitter<void>();

  rendezVousListe: RendezVous[] = [];
  message: { type: 'success' | 'error'; texte: string } | null = null;

  constructor(private rendezVousService: RendezVousService) {}

  ngOnChanges(): void {
    this.charger();
  }

  charger(): void {
    this.rendezVousService.listerTous().subscribe({
      next: (data) => (this.rendezVousListe = data)
    });
  }

  modifier(rdv: RendezVous): void {
    this.modifierDemande.emit(rdv);
  }

  annuler(rdv: RendezVous): void {
    if (rdv.statut === 'ANNULE') {
      return;
    }
    this.rendezVousService.annuler(rdv.id).subscribe({
      next: () => {
        this.message = { type: 'success', texte: 'Rendez-vous annule. La place a ete liberee.' };
        this.charger();
        this.rendezVousAnnule.emit();
      },
      error: (err) => {
        this.message = { type: 'error', texte: err?.error?.erreur ?? "Erreur lors de l'annulation." };
      }
    });
  }
}
