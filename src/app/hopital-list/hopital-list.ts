import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Hopital } from '../models/hopital.model';
import { HopitalService } from '../services/hopital.service';

@Component({
  selector: 'app-hopital-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hopital-list.html',
  styleUrl: './hopital-list.css'
})
export class HopitalList implements OnChanges {

  @Input() rafraichir = 0;

  hopitaux: Hopital[] = [];

  constructor(private hopitalService: HopitalService) {}

  ngOnChanges(changes: SimpleChanges): void {
    console.log('🔄 HopitalList - ngOnChanges', changes);
    this.charger();
  }

  charger(): void {
    console.log('🌐 Appel API:', this.hopitalService);

    this.hopitalService.listerTous().subscribe({
      next: (data) => {
        console.log('🏥 Hôpitaux reçus:', data);
        this.hopitaux = data;
      },
      error: (err) => {
        console.error('❌ Erreur API hôpitaux:', err);
      }
    });
  }
}