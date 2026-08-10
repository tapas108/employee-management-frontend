import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth';
import { LoginRequest } from '../../../core/models/login-request';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  constructor(

    private authService: AuthService,
    private router: Router

  ) { }

  loginForm = new FormGroup({

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    password: new FormControl('', [
      Validators.required
    ])

  });

  login(): void {

    if (this.loginForm.invalid) {
      return;
    }

    const request: LoginRequest = {

      email: this.loginForm.value.email!,

      password: this.loginForm.value.password!

    };

    this.authService

      .login(request)

      .subscribe({

        next: (response) => {

          this.authService.saveAccessToken(response.accessToken);

          this.authService.saveRefreshToken(response.refreshToken);

          this.router.navigate(['/dashboard']);

        },

        error: (error) => {

          console.error(error);

        }

      });

  }

}