import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../shared/services/auth';
import { User } from '../../shared/models/user.model';
import { DropdownDirective } from '../../shared/directives/dropdown';

@Component({
  selector: 'rw-header',
  imports: [DatePipe, RouterLink, DropdownDirective],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header implements OnInit {
  date: Date = new Date();
  user: User | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
  }

  onLogout(): void {
    this.authService.logout();
    void this.router.navigate(['/login']);
  }
}
