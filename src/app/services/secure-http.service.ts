import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SecurityService } from './security.service';

@Injectable({
  providedIn: 'root'
})
export class SecureHttpService {
  private baseUrl = 'http://localhost:8007/appcipher/secure';

  constructor(
    private http: HttpClient,
    private security: SecurityService
  ) {}

  // Méthode POST sécurisée
  securePost<T>(endpoint: string, data: any): Observable<T> {
    const { payload, headers } = this.security.prepareSecureData(data);

    return this.http.post<any>(
      `${this.baseUrl}${endpoint}`,
      payload,
      { headers: new HttpHeaders(headers) }
    ).pipe(
      map(response => this.security.decrypt(response))
    );
  }

  // Méthode GET sécurisée
  secureGet<T>(endpoint: string, params?: any): Observable<T> {
    const { payload, headers } = this.security.prepareSecureData(params || {});

    // Pour GET, on envoie les données dans les headers
    return this.http.get<any>(
      `${this.baseUrl}${endpoint}`,
      {
        headers: new HttpHeaders(headers),
        params: payload
      }
    ).pipe(
      map(response => this.security.decrypt(response))
    );
  }

  // Méthode PUT sécurisée
  securePut<T>(endpoint: string, data: any): Observable<T> {
    const { payload, headers } = this.security.prepareSecureData(data);

    return this.http.put<any>(
      `${this.baseUrl}${endpoint}`,
      payload,
      { headers: new HttpHeaders(headers) }
    ).pipe(
      map(response => this.security.decrypt(response))
    );
  }
}
