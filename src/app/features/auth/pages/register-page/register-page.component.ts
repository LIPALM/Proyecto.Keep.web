import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-register-page',
  imports: [
    RouterLink,
    ReactiveFormsModule,
  ],
  templateUrl: './register-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterPageComponent {
  private _authService = inject(AuthService);

  getErrorMessage = input<string>('Ocurrió un error al registrarse.');
  getError       = input<string>('Error de registro');

  router = inject(Router);

  isSaving  = signal(false);
  hasError  = signal(false);

  fb = inject(FormBuilder);

  RegisterForm = this.fb.group({
    name:     ['', [Validators.required, Validators.minLength(2)]],
    email:    ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  register() {
    if (this.RegisterForm.invalid) {
      this.showError();
      return;
    }

    this.isSaving.set(true);
    const { name, email, password } = this.RegisterForm.value;

    this._authService.register$({ name: name!, email: email!, password: password! })
      .subscribe(isRegistered => {
        this.isSaving.set(false);

        if (isRegistered) {
          this.router.navigateByUrl('/auth/login');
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