import { Injectable } from '@angular/core';
import { User } from '../models/user.model';
import { UserRole } from '../types/railway.types';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticated = false;

  login(user: User): void {
    this.isAuthenticated = true;
    window.localStorage.setItem('user', JSON.stringify(user));
  }

  logout(): void {
    this.isAuthenticated = false;
    window.localStorage.removeItem('user');
  }

  getCurrentUser(): User | null {
    const data = window.localStorage.getItem('user');
    return data ? (JSON.parse(data) as User) : null;
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated || this.getCurrentUser() !== null;
  }

  isAdmin(): boolean {
    const user = this.getCurrentUser();
    return user !== null && user.role === UserRole.Admin;
  }
}
