import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { ITrain } from '../models/train.model';

@Injectable({
  providedIn: 'root'
})
export class TrainsService {
  private baseUrl = 'https://railway-tickets-7u5w.onrender.com/trains';

  constructor(private http: HttpClient) {}

  // GET: получить все поезда
  getTrains(): Observable<ITrain[]> {
    return this.http.get<ITrain[]>(this.baseUrl).pipe(
      catchError(() => throwError(() => new Error('Ошибка загрузки расписания. Проверьте работу сервера.')))
    );
  }

  // GET: получить конкретный поезд по ID
  getTrainById(id: number | string): Observable<ITrain> {
    return this.http.get<ITrain>(`${this.baseUrl}/${id}`).pipe(
      catchError(() => throwError(() => new Error('Не удалось загрузить информацию о рейсе.')))
    );
  }

  // POST: добавить новый поезд (для админ-панели)
  addTrain(train: ITrain): Observable<ITrain> {
    return this.http.post<ITrain>(this.baseUrl, train).pipe(
      catchError(() => throwError(() => new Error('Ошибка при добавлении рейса на сервер.')))
    );
  }

  // PUT: обновить данные поезда или количество свободных мест
  updateTrain(train: ITrain): Observable<ITrain> {
    return this.http.put<ITrain>(`${this.baseUrl}/${train.id}`, train).pipe(
      catchError(() => throwError(() => new Error('Ошибка при обновлении данных рейса.')))
    );
  }

  // DELETE: удалить рейс (для админ-панели)
  deleteTrain(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      catchError(() => throwError(() => new Error('Ошибка при удалении рейса.')))
    );
  }
}
