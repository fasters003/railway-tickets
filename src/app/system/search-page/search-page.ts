import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TrainsService } from '../../shared/services/trains';
import { ITrain } from '../../shared/models/train.model';
import { DurationPipe } from '../../shared/pipes/duration-pipe';
import { getAverageDuration } from '../../shared/utils/price-calculator';

@Component({
  selector: 'rw-search-page',
  imports: [FormsModule, RouterLink, DurationPipe],
  templateUrl: './search-page.html',
  styleUrl: './search-page.scss'
})
export class SearchPage implements OnInit {
  trains: ITrain[] = [];
  filteredTrains: ITrain[] = [];

  minDate: string = new Date().toISOString().split('T')[0];

  filterFrom = '';
  filterTo = '';
  filterDate = '';

  isLoading = true;
  errorMessage = '';

  constructor(
    private trainsService: TrainsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTrains();
  }

  loadTrains(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.trainsService.getTrains().subscribe({
      next: (data: ITrain[]) => {
        this.trains = data;
        this.filteredTrains = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  applyFilter(): void {
    this.filteredTrains = this.trains.filter((t) => {
      const matchFrom = !this.filterFrom || t.from.toLowerCase().includes(this.filterFrom.trim().toLowerCase());
      const matchTo = !this.filterTo || t.to.toLowerCase().includes(this.filterTo.trim().toLowerCase());
      const matchDate = !this.filterDate || t.departureDate === this.filterDate;
      return matchFrom && matchTo && matchDate;
    });
  }

  resetFilter(): void {
    this.filterFrom = '';
    this.filterTo = '';
    this.filterDate = '';
    this.filteredTrains = [...this.trains];
  }

  get avgDuration(): number {
    return getAverageDuration(this.filteredTrains.map((t) => t.durationMinutes));
  }
}
