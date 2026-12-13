import { Routes } from '@angular/router';
import { Auth } from './auth/auth';
import { Login } from './auth/login/login';
import { Registration } from './auth/registration/registration';
import { System } from './system/system';
import { SearchPage } from './system/search-page/search-page';
import { BookingPage } from './system/booking-page/booking-page';
import { MyTicketsPage } from './system/my-tickets-page/my-tickets-page';
import { AdminPage } from './system/admin-page/admin-page';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: '',
    component: Auth,
    children: [
      { path: 'login', component: Login },
      { path: 'registration', component: Registration }
    ]
  },
  {
    path: 'system',
    component: System,
    children: [
      { path: '', redirectTo: 'search', pathMatch: 'full' },
      { path: 'search', component: SearchPage },
      { path: 'booking/:id', component: BookingPage },
      { path: 'my-tickets', component: MyTicketsPage },
      { path: 'admin', component: AdminPage }
    ]
  }
];
