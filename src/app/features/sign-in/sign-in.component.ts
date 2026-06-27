import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthApiService } from 'src/app/core/services/auth-api.service';
import { LocalDbService } from 'src/app/core/services/local-db.service';
import { TokenStorageService } from 'src/app/core/services/token-storage.service';
import { ToastService } from 'src/app/core/services/toast.service';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.sass'],
})
export class SignInComponent {
  isSubmitting = false;

  signInForm = this.formBuilder.group({
    username: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor(
    private formBuilder: FormBuilder,
    private authApi: AuthApiService,
    private localDb: LocalDbService,
    private tokenStorage: TokenStorageService,
    private router: Router,
    private toast: ToastService,
  ) {}

  get usernameControl() {
    return this.signInForm.get('username');
  }

  get passwordControl() {
    return this.signInForm.get('password');
  }

  submitSignIn(): void {
    this.signInForm.markAllAsTouched();

    if (this.signInForm.invalid) {
      this.toast.show('error', 'Please complete all fields correctly.');
      return;
    }

    this.isSubmitting = true;
    const { username, password } = this.signInForm.getRawValue();

    this.authApi.signIn({ username: username!, password: password! }).subscribe({
      next: async (token) => {
        this.isSubmitting = false;
        this.tokenStorage.saveToken(token);
        await this.localDb.saveUser({ username: username!, password: password! });
        this.toast.show('success', 'Login successful!');
        this.router.navigate(['/dashboard']);
      },
      error: async () => {
        const storedUser = await this.localDb.findUser(username!);

        if (storedUser && storedUser.password === password) {
          this.tokenStorage.saveOfflineSession();
          this.toast.show('success', 'Offline login successful!');
          this.router.navigate(['/dashboard']);
        } else {
          this.toast.show('error', 'Invalid credentials. Please try again.');
        }

        this.isSubmitting = false;
      },
    });
  }
}
