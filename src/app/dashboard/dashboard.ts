import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges } from '@angular/core';
import { Statistiques } from '../models/rendezvous.model';
import { RendezVousService } from '../services/rendezvous.service';

@Component({
  imports: [CommonModule],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnChanges{
  @Input() rafraichir = 0;

  stats: Statistiques | null = null;

  constructor(private rendezVousService: RendezVousService) {}

  ngOnChanges(): void {
    this.charger();
  }

  charger(): void {
    this.rendezVousService.statistiques().subscribe({
      next: (data) => (this.stats = data)
    });
  }

}
