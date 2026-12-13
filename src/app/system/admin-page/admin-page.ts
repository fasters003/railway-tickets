import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { TrainsService } from '../../shared/services/trains';
import { TicketsService } from '../../shared/services/tickets';
import { AuthService } from '../../shared/services/auth';
import { ITrain, Train } from '../../shared/models/train.model';
import { ITicket } from '../../shared/models/ticket.model';
import { DurationPipe } from '../../shared/pipes/duration-pipe';

@Component({
  selector: 'rw-admin-page',
  imports: [FormsModule, DurationPipe],
  templateUrl: './admin-page.html',
  styleUrl: './admin-page.scss'
})
export class AdminPage implements OnInit {
  trains: ITrain[] = [];
  allTickets: ITicket[] = [];

  minDate: string = this.getTodayDate();

  number = '';
  from = '';
  to = '';
  departureDate = '';
  departureTime = '';
  durationMinutes = 360;
  pricePlazkart = 2000;
  priceCoupe = 4000;
  seatsAvailable = 50;

  editingTrain: ITrain | null = null;

  statusMsg = '';
  errorMsg = '';

  constructor(
    private trainsService: TrainsService,
    private ticketsService: TicketsService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    if (!this.authService.isAdmin()) {
      void this.router.navigate(['/system', 'search']);
      return;
    }
    this.loadAll();
  }

  // Возвращает локальную сегодняшнюю дату в формате YYYY-MM-DD
  private getTodayDate(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  // Если выбрана сегодняшняя дата, минимальное время — текущее (HH:mm)
  get minTime(): string {
    if (this.departureDate === this.getTodayDate()) {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      return `${hours}:${minutes}`;
    }
    return '';
  }

  loadAll(): void {
    this.trainsService.getTrains().subscribe({
      next: (data) => {
        this.trains = data;
        this.cdr.detectChanges();
      },
      error: (err: Error) => {
        this.errorMsg = err.message;
        this.cdr.detectChanges();
      }
    });

    this.ticketsService.getAllTickets().subscribe({
      next: (data) => {
        this.allTickets = data;
        this.cdr.detectChanges();
      },
      error: (err: Error) => {
        this.errorMsg = err.message;
        this.cdr.detectChanges();
      }
    });
  }

  onAddTrain(form: NgForm): void {
    if (form.invalid) return;

    const selectedDateTime = new Date(`${this.departureDate}T${this.departureTime}`);
    if (selectedDateTime <= new Date()) {
      this.errorMsg = 'Нельзя создать рейс с прошедшими датой или временем отправления.';
      this.cdr.detectChanges();
      return;
    }

    this.errorMsg = '';

    const newTrain = new Train(
      this.number,
      this.from,
      this.to,
      this.departureDate,
      this.departureTime,
      this.durationMinutes,
      this.pricePlazkart,
      this.priceCoupe,
      this.seatsAvailable
    );

    this.trainsService.addTrain(newTrain).subscribe({
      next: (created) => {
        this.trains.push(created);
        form.resetForm({ durationMinutes: 360, pricePlazkart: 2000, priceCoupe: 4000, seatsAvailable: 50 });
        this.notify('Новый рейс успешно добавлен в расписание!');
        this.cdr.detectChanges();
      },
      error: (err: Error) => {
        this.errorMsg = err.message;
        this.cdr.detectChanges();
      }
    });
  }

  startEdit(train: ITrain): void {
    this.editingTrain = { ...train };
  }

  onSaveTrain(): void {
    if (!this.editingTrain) return;

    this.trainsService.updateTrain(this.editingTrain).subscribe({
      next: (updated) => {
        const idx = this.trains.findIndex((t) => t.id === updated.id);
        if (idx !== -1) this.trains[idx] = updated;
        this.editingTrain = null;
        this.notify('Параметры рейса обновлены.');
        this.cdr.detectChanges();
      },
      error: (err: Error) => {
        this.errorMsg = err.message;
        this.cdr.detectChanges();
      }
    });
  }

  onDeleteTrain(id?: number | string): void {
    if (!id || !confirm('Удалить этот рейс из расписания?')) return;

    this.trainsService.deleteTrain(id).subscribe({
      next: () => {
        this.trains = this.trains.filter((t) => t.id !== id);
        this.notify('Рейс удален.');
        this.cdr.detectChanges();
      },
      error: (err: Error) => {
        this.errorMsg = err.message;
        this.cdr.detectChanges();
      }
    });
  }

  private notify(msg: string): void {
    this.statusMsg = msg;
    setTimeout(() => {
      this.statusMsg = '';
      this.cdr.detectChanges();
    }, 4000);
  }
}
