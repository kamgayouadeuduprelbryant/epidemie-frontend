import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HopitalService } from '../services/hopital.service';

@Component({
  selector: 'app-hopital-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './hopital-form.html',
  styleUrl: './hopital-form.css',
})
export class HopitalForm {

  private fb = inject(FormBuilder);
  private hopitalService = inject(HopitalService);

  @Output() hopitalCree = new EventEmitter<void>();

  message: { type: 'success' | 'error'; texte: string } | null = null;

  form = this.fb.group({
    nom: ['', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(100)
    ]],

    localisation: ['', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(100)
    ]],

    capacite: [null as number | null, [
      Validators.required,
      Validators.min(1),
      Validators.max(500)
    ]]
  });

  get f() {
    return this.form.controls;
  }

  envoyer(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.hopitalService.creer(this.form.value as any).subscribe({
      next: () => {
        this.message = {
          type: 'success',
          texte: 'Hôpital enregistré avec succès.'
        };

        this.form.reset();
        this.hopitalCree.emit();
      },

      error: (err) => {
        this.message = {
          type: 'error',
          texte: err?.error?.erreur ??
            "Erreur lors de l'enregistrement de l'hôpital."
        };
      }
    });
  }
}