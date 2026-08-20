import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PatientService } from '../services/patient.service';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  styleUrl: './patient-form.css',
  templateUrl: './patient-form.html',
})
export class PatientForm {

  private fb = inject(FormBuilder);
  private patientService = inject(PatientService);

  @Output() patientCree = new EventEmitter<void>();

  message: { type: 'success' | 'error'; texte: string } | null = null;

  form = this.fb.group({
    nom: [
      '',
      [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(100)
      ]
    ],

    prenom: [
      '',
      [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(100)
      ]
    ],

    localisation: [
      '',
      [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(100)
      ]
    ]
  });

  get f() {
    return this.form.controls;
  }

  envoyer(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.patientService.creer(this.form.value as any).subscribe({

      next: () => {
        this.message = {
          type: 'success',
          texte: 'Patient enregistré avec succès.'
        };

        this.form.reset();

        this.patientCree.emit();
      },

      error: (err) => {
        this.message = {
          type: 'error',
          texte: err?.error?.erreur ??
            "Erreur lors de l'enregistrement du patient."
        };
      }

    });
  }
}