import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ToastType = 'success' | 'error' | '';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private readonly messageSubject = new BehaviorSubject<string | null>(null);
  private readonly typeSubject = new BehaviorSubject<ToastType>('');

  readonly message$ = this.messageSubject.asObservable();
  readonly type$ = this.typeSubject.asObservable();

  show(type: Exclude<ToastType, ''>, message: string, durationMs = 3000): void {
    this.typeSubject.next(type);
    this.messageSubject.next(message);

    setTimeout(() => this.dismiss(), durationMs);
  }

  dismiss(): void {
    this.messageSubject.next(null);
    this.typeSubject.next('');
  }
}
