import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { LoginCredentials } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root',
})
export class AuthApiService {
  private readonly baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  signIn(credentials: LoginCredentials): Observable<string> {
    return this.http.post<string>(`${this.baseUrl}/account/login`, credentials);
  }
}
