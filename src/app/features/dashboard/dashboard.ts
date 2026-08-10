import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserProfile } from '../../core/models/user-profile';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  
user!: UserProfile;

constructor(

    private authService: AuthService,

    private router: Router

){}

logout(): void {

    this.authService.logout();

    this.router.navigate(['/login']);

}

  ngOnInit(): void {

    this.authService

        .getProfile()

        .subscribe({

            next: (response) => {

                this.user = response;

            },

            error: (error) => {

                console.error(error);

            }

        });

}

}