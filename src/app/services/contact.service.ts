import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ContactFormValue, ContactResponse } from '../models/contact-form.model';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);
  /** Cambia esta ruta al configurar un endpoint externo. */
  private readonly endpoint = '/contact.php';

  send(form: ContactFormValue): Observable<ContactResponse> {
    return this.http.post<ContactResponse>(this.endpoint, form);
  }
}
