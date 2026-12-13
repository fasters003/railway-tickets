import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router'; //
import { AuthService } from '../shared/services/auth';

@Component({
  selector: 'rw-auth',
  imports: [RouterOutlet],
  templateUrl: './auth.html',
  styleUrl: './auth.scss'
})
export class Auth implements OnInit {
  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // Если пользователь уже вошел в систему, сразу перенаправляем в личный кабинет
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/system', 'search']);
    }
  }
}
