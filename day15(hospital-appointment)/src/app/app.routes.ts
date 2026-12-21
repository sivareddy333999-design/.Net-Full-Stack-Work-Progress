import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: 'home', component: Home, title: 'CarePlus | Home' },
  {
    path: 'appointments',
    loadComponent: () => import('./pages/appointments/appointments').then((m) => m.Appointments),
    title: 'CarePlus | Appointments',
  },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' },
];
