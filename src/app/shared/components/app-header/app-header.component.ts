import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { TokenStorageService } from 'src/app/core/services/token-storage.service';

@Component({
  selector: 'app-header',
  templateUrl: './app-header.component.html',
  styleUrls: ['./app-header.component.sass'],
})
export class AppHeaderComponent {
  @Input() title = 'Dashboard';

  constructor(
    private tokenStorage: TokenStorageService,
    private router: Router,
  ) {}

  signOut(): void {
    this.tokenStorage.clearToken();
    this.router.navigate(['/sign-in']);
  }
}
