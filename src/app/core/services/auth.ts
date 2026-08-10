import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { LoginRequest } from '../models/login-request';
import { LoginResponse } from '../models/login-response';
import { UserProfile } from '../models/user-profile';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  login(request: LoginRequest): Observable<LoginResponse> {

    return this.http.post<LoginResponse>(
      `${this.baseUrl}/login`,
      request
    );

  }

  saveAccessToken(token: string): void {

    localStorage.setItem('accessToken', token);

}

saveRefreshToken(token: string): void {

    localStorage.setItem('refreshToken', token);

}

getAccessToken(): string | null {

    return localStorage.getItem('accessToken');

}

getRefreshToken(): string | null {

    return localStorage.getItem('refreshToken');

}

logout(): void {

    localStorage.removeItem('accessToken');

    localStorage.removeItem('refreshToken');

}

getProfile() {

    return this.http.get<UserProfile>(
        `${this.baseUrl}/profile`
    );

}

refreshToken(): Observable<LoginResponse> {

    const request = {

        refreshToken: this.getRefreshToken()!

    };

    return this.http.post<LoginResponse>(
        `${this.baseUrl}/refresh-token`,
        request
    );

}

}