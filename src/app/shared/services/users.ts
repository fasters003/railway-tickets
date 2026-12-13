import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private baseUrl = 'https://railway-tickets-7u5w.onrender.com/users';

  constructor(private http: HttpClient) {}

  // Получение пользователя по email (возвращает объект User или undefined)
  getUserByEmail(email: string): Observable<User | undefined> {
    return this.http
      .get<User[]>(`${this.baseUrl}?email=${email}`)
      .pipe(map((users: User[]) => (users[0] ? users[0] : undefined)));
  }

  // Регистрация нового пользователя (POST-запрос)
  createNewUser(user: User): Observable<User> {
    return this.http.post<User>(this.baseUrl, user);
  }
}
