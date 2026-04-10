import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { LoginRequest, LoginResponse } from '../interfaces/auth.interface';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private http = inject(HttpClient);
    private readonly baseUrl = 'http://localhost:3000/api/v1/usuariocontroller';

    login(data: LoginRequest): Observable<LoginResponse>{
        return this.http.post<LoginResponse>(`${this.baseUrl}/login`, data).pipe(
            tap(response => {
                localStorage.setItem('token', response.token);
            })
        )
    } 
}