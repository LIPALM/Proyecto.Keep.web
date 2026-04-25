import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from 'src/app/core/services/auth.service';
import { LucideAngularModule, X } from "lucide-angular";

@Component({
  selector: 'app-login-page',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    LucideAngularModule
],
  templateUrl: './login-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {
  private _authService = inject(AuthService);
  readonly X = X;

  getErrorMessage = input<string>('Email o contraseña incorrectos.');
  getError = input<string>('Credenciales inválidas');

  router = inject(Router);

  isSaving = signal(false);
  hasError = signal(false);
  hasErrorr = signal(true);

  fb = inject(FormBuilder);

  LoginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });


  login() {
    if (this.LoginForm.invalid) {
      this.showError();
      return;
    }

    this.isSaving.set(true);
    const { email, password } = this.LoginForm.value;

    this._authService.login$({ email: email!, password: password! }).subscribe(isAuthenticated => {
      this.isSaving.set(false);
      if (isAuthenticated) {
        this.router.navigateByUrl('/notes');
      } else {
        this.showError();
      }
    });
  }

  private showError() {
    this.hasError.set(true);
    setTimeout(() => this.hasError.set(false), 3000);
  }
}
