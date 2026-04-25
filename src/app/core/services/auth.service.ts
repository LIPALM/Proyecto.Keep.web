import { HttpClient } from "@angular/common/http";
import { computed, inject, Injectable, signal } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, map, Observable, of } from "rxjs";
import { environment } from "src/environments/environments";
import { AuthResponse } from "../models/auth-response.interface";
import { UserLogin, UserRegister } from "../models/user.interface";
import { TokenPayload } from "../models/token-payload.interface";

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _http = inject(HttpClient);
  private _router = inject(Router);
  private _apiUrl = `${environment.apiUser}/api/v1`;

  private _token = signal<string | null>(localStorage.getItem('token'));

  private decodeToken(token: string): TokenPayload | null {
    try {
      const payload = token.split('.')[1];
      return JSON.parse(atob(payload));
    } catch {
      return null;
    }
  }

  currentUser = computed<TokenPayload | null>(() => {
    const token = this._token();
    if (!token) return null;
    return this.decodeToken(token);
  });

  token = computed(() => this._token());
  isAuthenticated = computed(() => !!this._token());

  login$(data: UserLogin) : Observable<boolean> {
    return this._http.post<AuthResponse>
    (`${this._apiUrl}/usuariocontroller/login`, data)
    .pipe(
      map(resp => {
        this._token.set(resp.access_token);
        localStorage.setItem('token', resp.access_token);
        return true;
      }),
      catchError(() => {
        this.logout();
        return of(false);
      })
    );
  }

  register$(data: UserRegister): Observable<boolean> {
    return this._http.post<UserRegister>
    (`${this._apiUrl}/usuariocontroller/save`, data)
    .pipe(
      map(() => true),
      catchError(() => of(false))
    );
  }

  logout() {
    this._token.set(null);
    localStorage.removeItem('token'); // 👈 borra el token al salir
    this._router.navigateByUrl('/auth/login');
  }
}
