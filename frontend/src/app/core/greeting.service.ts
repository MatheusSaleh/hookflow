import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';

export interface Greeting {
  message: string;
}

/** Talks to the backend `/hello` endpoint; used to check API connectivity. */
@Injectable({ providedIn: 'root' })
export class GreetingService {
  private readonly http = inject(HttpClient);

  getGreeting(): Observable<Greeting> {
    return this.http.get<Greeting>(`${environment.apiBaseUrl}/hello`);
  }
}
