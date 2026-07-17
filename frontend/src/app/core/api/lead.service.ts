import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LeadRequest, LeadResponse } from './lead.model';

/**
 * Client for the .NET lead-capture API.
 * Base URL comes from the environment: an absolute URL in dev, the relative
 * '/api' path in production (Nginx reverse-proxies it to the API container).
 */
@Injectable({ providedIn: 'root' })
export class LeadService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${environment.apiUrl}/leads`;

  create(payload: LeadRequest): Observable<LeadResponse> {
    return this.http.post<LeadResponse>(this.endpoint, payload);
  }
}
