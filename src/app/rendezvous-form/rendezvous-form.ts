import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  inject
} from '@angular/core';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { RendezVous } from '../models/rendezvous.model';
import { Patient } from '../models/patient.model';
import { Hopital } from '../models/hopital.model';

import { PatientService } from '../services/patient.service';
import { HopitalService } from '../services/hopital.service';
import { RendezVousService } from '../services/rendezvous.service';

@Component({
  selector: 'app-rendezvous-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  styleUrl: './rendezvous-form.css',
  templateUrl: './rendezvous-form.html',
})
export class RendezvousForm implements OnInit, OnChanges {

  @Input() rendezVousAModifier: RendezVous | null = null;

  @Output() rendezVousEnregistre = new EventEmitter<void>();
  @Output() annulerModification = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  private patientService = inject(PatientService);
  private hopitalService = inject(HopitalService);
  private rendezVousService = inject(RendezVousService);

  patients: Patient[] = [];
  hopitauxDisponibles: Hopital[] = [];

  chargementHopitaux = false;

  message: {
    type: 'success' | 'error';
    texte: string
  } | null = null;

  form = this.fb.group({
    patientId: [
      null as number | null,
      Validators.required
    ],

    hopitalId: [
      null as number | null,
      Validators.required
    ],

    date: [
      '',
      Validators.required
    ],

    heure: [
      '',
      Validators.required
    ]
  });

  get f() {
    return this.form.controls;
  }

  ngOnInit(): void {

    this.patientService.listerTous().subscribe(
      (data) => {
        this.patients = data;
      }
    );

    this.form.controls.patientId.valueChanges.subscribe(
      (patientId) => {

        this.form.patchValue({
          hopitalId: null
        });

        this.hopitauxDisponibles = [];

        if (patientId) {
          this.chargerHopitauxDisponibles(patientId);
        }
      }
    );
  }

  ngOnChanges(): void {

    if (this.rendezVousAModifier) {

      const rdv = this.rendezVousAModifier;

      this.form.patchValue({
        patientId: rdv.patientId,
        hopitalId: rdv.hopitalId,
        date: rdv.date,
        heure: rdv.heure
      });

      this.chargerHopitauxDisponibles(
        rdv.patientId,
        rdv.hopitalId
      );
    }
  }

  chargerHopitauxDisponibles(
    patientId: number,
    hopitalActuelAConserver?: number
  ): void {

    this.chargementHopitaux = true;

    this.hopitalService
      .hopitauxDisponibles(patientId)
      .subscribe({

        next: (data) => {
          this.hopitauxDisponibles = data;
          this.chargementHopitaux = false;
        },

        error: () => {
          this.chargementHopitaux = false;
        }
      });
  }

  envoyer(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.value as any;

    const requete = this.rendezVousAModifier
      ? this.rendezVousService.modifier(
          this.rendezVousAModifier.id,
          payload
        )
      : this.rendezVousService.creer(payload);

    requete.subscribe({

      next: () => {

        this.message = {
          type: 'success',
          texte: this.rendezVousAModifier
            ? 'Rendez-vous modifié avec succès.'
            : 'Rendez-vous confirmé avec succès.'
        };

        this.form.reset();
        this.hopitauxDisponibles = [];

        this.rendezVousEnregistre.emit();
      },

      error: (err) => {

        this.message = {
          type: 'error',
          texte: err?.error?.erreur ??
            'Erreur lors de la prise du rendez-vous.'
        };
      }
    });
  }

  annuler(): void {

    this.form.reset();
    this.hopitauxDisponibles = [];

    this.annulerModification.emit();
  }
}