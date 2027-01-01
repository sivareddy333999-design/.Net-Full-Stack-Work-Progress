import { Routes } from '@angular/router';
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', loadComponent: () => import('./pages/home').then((m) => m.Home) },
  { path: 'apply', loadComponent: () => import('./pages/apply').then((m) => m.Apply) },
  {
    path: 'applications',
    loadComponent: () => import('./pages/applications').then((m) => m.Applications),
  },
  {
    path: 'applications/:id',
    loadComponent: () => import('./pages/details').then((m) => m.Details),
  },
  { path: '**', redirectTo: 'home' },
];
