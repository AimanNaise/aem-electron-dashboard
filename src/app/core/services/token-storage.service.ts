import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TokenStorageService {
  private readonly storageKey = 'aem_session_token';
  readonly offlineToken = 'offline-session';

  getToken(): string | null {
    return localStorage.getItem(this.storageKey);
  }

  saveToken(token: string): void {
    localStorage.setItem(this.storageKey, token);
  }

  saveOfflineSession(): void {
    localStorage.setItem(this.storageKey, this.offlineToken);
  }

  clearToken(): void {
    localStorage.removeItem(this.storageKey);
  }

  hasSession(): boolean {
    return !!this.getToken();
  }

  isOfflineSession(): boolean {
    return this.getToken() === this.offlineToken;
  }
}
