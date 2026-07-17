import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';

import { TranslationService } from '../../../../core/i18n/translation.service';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { LeadService } from '../../../../core/api/lead.service';
import { LeadRequest } from '../../../../core/api/lead.model';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

/**
 * Lead capture form.
 *
 * Task 3 scope: full mobile-first structure, i18n labels, reactive validation,
 * and submit-state UI. The actual HTTP call to the .NET API (LeadService) is
 * wired in Task 4 — the submit handler currently simulates the request shape
 * so the UX (submitting → success/error) is complete and testable.
 */
@Component({
  selector: 'app-lead-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    TranslatePipe,
  ],
  templateUrl: './lead-form.component.html',
  styleUrl: './lead-form.component.scss',
})
export class LeadFormComponent {
  protected readonly i18n = inject(TranslationService);
  private readonly fb = inject(FormBuilder);
  private readonly leads = inject(LeadService);

  protected readonly state = signal<SubmitState>('idle');

  protected readonly interestKeys = [
    'realEstate',
    'music',
    'martialArts',
    'other',
  ] as const;

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.minLength(6)]],
    company: [''],
    interest: ['realEstate', [Validators.required]],
    message: [''],
    // Honeypot: hidden from real users via CSS; bots tend to fill every field.
    website: [''],
  });

  /** Returns the translated validation message for a control, if invalid+touched. */
  protected errorFor(controlName: keyof typeof this.form.controls): string | null {
    const control = this.form.controls[controlName];
    if (!control.touched || control.valid) {
      return null;
    }
    if (control.hasError('required')) {
      return this.i18n.translate('leadForm.validation.required');
    }
    if (control.hasError('email')) {
      return this.i18n.translate('leadForm.validation.email');
    }
    if (control.hasError('minlength')) {
      const min = control.getError('minlength').requiredLength;
      return this.i18n.translate('leadForm.validation.minLength', { min });
    }
    return null;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.state.set('submitting');

    const raw = this.form.getRawValue();
    const payload: LeadRequest = {
      name: raw.name,
      email: raw.email,
      phone: raw.phone,
      company: raw.company || undefined,
      interest: raw.interest,
      message: raw.message || undefined,
      locale: this.i18n.locale(),
      website: raw.website || undefined,
    };

    this.leads.create(payload).subscribe({
      next: () => {
        this.state.set('success');
        this.form.reset({ interest: 'realEstate' });
      },
      error: () => {
        this.state.set('error');
      },
    });
  }

  protected resetState(): void {
    this.state.set('idle');
  }
}
