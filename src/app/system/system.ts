import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Sidebar } from './sidebar/sidebar';
import { AuthService } from '../shared/services/auth';

@Component({
  selector: 'rw-system',
  imports: [RouterOutlet, Header, Sidebar],
  templateUrl: './system.html',
  styleUrl: './system.scss'
})
export class System implements OnInit {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.authService.isLoggedIn()) {
      void this.router.navigate(['/login']);
    }
  }
}
