import { Component } from '@angular/core';
import { ToastService, ToastType } from './core/services/toast.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.sass'],
})
export class AppComponent {
  message: string | null = null;
  type: ToastType = '';

  constructor(private toast: ToastService) {
    this.toast.message$.subscribe((msg) => {
      this.message = msg;
    });

    this.toast.type$.subscribe((type) => {
      this.type = type;
    });
  }
}
