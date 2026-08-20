import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges } from '@angular/core';
import { Patient } from '../models/patient.model';
import { PatientService } from '../services/patient.service';

@Component({
  imports: [CommonModule],
  selector: 'app-patient-list',
  styleUrl: './patient-list.css',
  templateUrl: './patient-list.html',
})
export class PatientList implements OnChanges{
    @Input() rafraichir = 0;

  patients: Patient[] = [];

  constructor(private patientService: PatientService) {}

  ngOnChanges(): void {
    this.charger();
  }

  charger(): void {
    this.patientService.listerTous().subscribe({
      next: (data) => (this.patients = data)
    });
  }
}
