import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TicketsService } from '../../shared/services/tickets';
import { TrainsService } from '../../shared/services/trains';
import { AuthService } from '../../shared/services/auth';
import { ITicket } from '../../shared/models/ticket.model';
import { ITrain } from '../../shared/models/train.model';
import { TicketStatus } from '../../shared/types/railway.types';

@Component({
  selector: 'rw-my-tickets-page',
  imports: [FormsModule],
  templateUrl: './my-tickets-page.html',
  styleUrl: './my-tickets-page.scss'
})
export class MyTicketsPage implements OnInit {
  tickets: ITicket[] = [];
  trainsMap = new Map<number | string, ITrain>();
  TicketStatus = TicketStatus;

  editingTicketId: number | string | null = null;
  editPassengerName = '';
  editPassport = '';

  errorMessage = '';
  successMessage = '';

  constructor(
    private ticketsService: TicketsService,
    private trainsService: TrainsService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    const user = this.authService.getCurrentUser();
    if (!user?.id) return;

    this.trainsService.getTrains().subscribe({
      next: (trains) => {
        trains.forEach((t) => {
          if (t.id !== undefined) {
            this.trainsMap.set(t.id, t);
            this.trainsMap.set(String(t.id), t);
          }
        });
        this.cdr.detectChanges();
      }
    });

    this.ticketsService.getTicketsByUserId(user.id).subscribe({
      next: (data) => {
        this.tickets = data;
        this.cdr.detectChanges();
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.cdr.detectChanges();
      }
    });
  }

  getTrainInfo(trainId: number | string): string {
    const train = this.trainsMap.get(trainId) || this.trainsMap.get(String(trainId));
    return train ? `${train.number} (${train.from} → ${train.to}, ${train.departureDate})` : `Рейс #${trainId}`;
  }

  startEdit(ticket: ITicket): void {
    this.editingTicketId = ticket.id ?? null;
    this.editPassengerName = ticket.passengerName;
    this.editPassport = ticket.passport;
  }

  saveEdit(ticket: ITicket): void {
    const updated: ITicket = {
      ...ticket,
      passengerName: this.editPassengerName,
      passport: this.editPassport
    };

    this.ticketsService.updateTicket(updated).subscribe({
      next: (res) => {
        const idx = this.tickets.findIndex((t) => t.id === res.id);
        if (idx !== -1) this.tickets[idx] = res;
        this.editingTicketId = null;
        this.showSuccess('Данные пассажира успешно обновлены.');
        this.cdr.detectChanges();
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.cdr.detectChanges();
      }
    });
  }

  payTicket(ticket: ITicket): void {
    const updated: ITicket = { ...ticket, status: TicketStatus.Paid };
    this.ticketsService.updateTicket(updated).subscribe({
      next: (res) => {
        const idx = this.tickets.findIndex((t) => t.id === res.id);
        if (idx !== -1) this.tickets[idx] = res;
        this.showSuccess('Билет успешно оплачен!');
        this.cdr.detectChanges();
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.cdr.detectChanges();
      }
    });
  }

  cancelTicket(ticket: ITicket): void {
    if (!ticket.id || !confirm('Вы действительно хотите сдать этот билет?')) return;

    this.ticketsService.deleteTicket(ticket.id).subscribe({
      next: () => {
        this.tickets = this.tickets.filter((t) => t.id !== ticket.id);
        this.showSuccess('Билет успешно возвращен.');
        this.cdr.detectChanges();
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.cdr.detectChanges();
      }
    });
  }

  private showSuccess(msg: string): void {
    this.successMessage = msg;
    setTimeout(() => {
      this.successMessage = '';
      this.cdr.detectChanges();
    }, 4000);
  }
}
