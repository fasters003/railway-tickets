import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TrainsService } from '../../shared/services/trains';
import { TicketsService } from '../../shared/services/tickets';
import { AuthService } from '../../shared/services/auth';
import { ITrain } from '../../shared/models/train.model';
import { Ticket } from '../../shared/models/ticket.model';
import { TicketStatus, WagonType } from '../../shared/types/railway.types';
import { calculateTicketPrice } from '../../shared/utils/price-calculator';
import { DurationPipe } from '../../shared/pipes/duration-pipe';

@Component({
  selector: 'rw-booking-page',
  imports: [FormsModule, RouterLink, DurationPipe],
  templateUrl: './booking-page.html',
  styleUrl: './booking-page.scss'
})
export class BookingPage implements OnInit {
  train: ITrain | null = null;
  WagonType = WagonType;

  passengerName = '';
  passport = '';
  selectedWagon: WagonType = WagonType.Plazkart;
  hasBaggage = false;
  isChild = false;
  payNow = true;

  errorMessage = '';
  isSubmitting = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private trainsService: TrainsService,
    private ticketsService: TicketsService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.passengerName = currentUser.name;
    }

    const trainId = this.route.snapshot.paramMap.get('id');
    if (trainId) {
      this.trainsService.getTrainById(trainId).subscribe({
        next: (data) => {
          this.train = data;
          this.cdr.detectChanges();
        },
        error: (err: Error) => {
          this.errorMessage = err.message;
          this.cdr.detectChanges();
        }
      });
    }
  }

  get totalPrice(): number {
    if (!this.train) return 0;
    return calculateTicketPrice(
      this.train.pricePlazkart,
      this.selectedWagon,
      this.hasBaggage,
      this.isChild
    );
  }

  onBook(form: NgForm): void {
    if (form.invalid || !this.train) {
      return;
    }

    const user = this.authService.getCurrentUser();
    if (!user || !user.id) {
      this.errorMessage = 'Необходимо авторизоваться для покупки билета.';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const newTicket = new Ticket(
      user.id,
      this.train.id!,
      this.passengerName,
      this.passport,
      this.selectedWagon,
      this.totalPrice,
      this.payNow ? TicketStatus.Paid : TicketStatus.Booked
    );

    this.ticketsService.bookTicket(newTicket).subscribe({
      next: () => {
        const updatedTrain: ITrain = {
          ...this.train!,
          seatsAvailable: Math.max(0, this.train!.seatsAvailable - 1)
        };
        this.trainsService.updateTrain(updatedTrain).subscribe({
          next: () => {
            void this.router.navigate(['/system', 'my-tickets']);
          },
          error: () => {
            void this.router.navigate(['/system', 'my-tickets']);
          }
        });
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.isSubmitting = false;
        this.cdr.detectChanges();
      }
    });
  }
}
