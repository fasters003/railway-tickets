import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { ITicket } from '../models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class TicketsService {
  private baseUrl = 'https://railway-tickets-7u5w.onrender.com/tickets';

  constructor(private http: HttpClient) {}

  // GET: получить все билеты (для админ-панели)
  getAllTickets(): Observable<ITicket[]> {
    return this.http.get<ITicket[]>(this.baseUrl).pipe(
      catchError(() => throwError(() => new Error('Ошибка загрузки списка билетов.')))
    );
  }

  // GET: получить билеты конкретного пользователя
  getTicketsByUserId(userId: number): Observable<ITicket[]> {
    return this.http.get<ITicket[]>(`${this.baseUrl}?userId=${userId}`).pipe(
      catchError(() => throwError(() => new Error('Не удалось загрузить ваши билеты.')))
    );
  }

  // POST: оформить/забронировать билет
  bookTicket(ticket: ITicket): Observable<ITicket> {
    return this.http.post<ITicket>(this.baseUrl, ticket).pipe(
      catchError(() => throwError(() => new Error('Ошибка оформления билета. Попробуйте позже.')))
    );
  }

  // PUT: изменить данные билета (например, ФИО пассажира или статус оплаты)
  updateTicket(ticket: ITicket): Observable<ITicket> {
    return this.http.put<ITicket>(`${this.baseUrl}/${ticket.id}`, ticket).pipe(
      catchError(() => throwError(() => new Error('Ошибка при обновлении билета.')))
    );
  }

  // DELETE: отменить/сдать билет
  deleteTicket(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      catchError(() => throwError(() => new Error('Ошибка при отмене билета.')))
    );
  }
}
