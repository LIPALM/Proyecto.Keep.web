import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login-page.component.html',
})
export class LoginPageComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  private  get authService() {
    return inject(AuthService);
  }

  loginForm = this.fb.group({
    usuario: ['', [Validators.required]], // Ajusta al nombre de tu DTO en Nest
    password: ['', [Validators.required]]
  });

  onSubmit() {
    if (this.loginForm.valid) {
      const credentials = this.loginForm.value as any; 
      this.authService.login(credentials).subscribe({
        next: (res: any) => {
          console.log('Login exitoso', res);
          this.router.navigate(['/dashboard']); // O a donde redirijas
        },
        error: (err: any) => console.error('Error en el login', err)
      });
    }
  }
}