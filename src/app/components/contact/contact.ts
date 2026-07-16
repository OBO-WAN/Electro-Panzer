import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, Validators, NonNullableFormBuilder, AbstractControl, ValidationErrors } from '@angular/forms';
import { finalize } from 'rxjs';
import { ContactService } from '../../services/contact.service';

function optionalChileanPhone(control: AbstractControl): ValidationErrors | null {
  const value = control.value.trim();
  return !value || /^\+?[0-9\s()-]{8,20}$/.test(value) ? null : { phone: true };
}
@Component({ selector: 'app-contact', imports: [ReactiveFormsModule], templateUrl: './contact.html', styleUrl: './contact.scss' })
export class ContactComponent {
  private readonly fb = inject(NonNullableFormBuilder); private readonly contactService = inject(ContactService);
  protected readonly submitted = signal(false); protected readonly sending = signal(false); protected readonly status = signal<'idle'|'success'|'error'>('idle');
  protected readonly form = this.fb.group({ nombre: ['', [Validators.required]], correo: ['', [Validators.required, Validators.email]], telefono: ['', [optionalChileanPhone]], mensaje: ['', [Validators.required]], privacidad: [false, [Validators.requiredTrue]], sitioWeb: [''] });
  protected showError(name: keyof typeof this.form.controls): boolean { const control = this.form.controls[name]; return control.invalid && (control.touched || this.submitted()); }
  protected error(name: 'nombre'|'correo'|'telefono'|'mensaje'|'privacidad'): string {
    const errors = this.form.controls[name].errors; if (!errors) return '';
    if (name === 'nombre') return 'Ingresa tu nombre.';
    if (name === 'correo') return errors['required'] ? 'Ingresa tu correo electrónico.' : 'Ingresa un correo válido.';
    if (name === 'telefono') return 'Ingresa un teléfono válido o deja este campo vacío.';
    if (name === 'mensaje') return 'Escribe tu mensaje.';
    return 'Debes aceptar la política de privacidad.';
  }
  protected submit(): void { if (this.sending()) return; this.submitted.set(true); this.status.set('idle'); if (this.form.invalid) { this.form.markAllAsTouched(); return; } this.sending.set(true); this.contactService.send(this.form.getRawValue()).pipe(finalize(() => this.sending.set(false))).subscribe({ next: (response) => { this.status.set(response.success ? 'success' : 'error'); if (response.success) { this.form.reset(); this.submitted.set(false); } }, error: () => this.status.set('error') }); }
}
