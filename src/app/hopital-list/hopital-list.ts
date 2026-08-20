import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges } from '@angular/core';
import { Hopital } from '../models/hopital.model';
import { HopitalService } from '../services/hopital.service';

@Component({
  imports: [CommonModule],
  selector: 'app-hopital-list',
  styleUrl: './hopital-list.css',
  templateUrl: './hopital-list.html',
})
export class HopitalList implements OnChanges{
  @Input() rafraichir = 0; // change ce nombre depuis le parent pour forcer un rechargement

  hopitaux: Hopital[] = [];

  constructor(private hopitalService: HopitalService) {}

  ngOnChanges(): void {
    this.charger();
  }

  charger(): void {
    this.hopitalService.listerTous().subscribe({
      next: (data) => (this.hopitaux = data)
    });
  }
}
