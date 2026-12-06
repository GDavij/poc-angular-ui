import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'foundations' },
  { path: 'foundations', title: 'Foundations', loadComponent: () => import('./pages/foundations').then((m) => m.Foundations) },
  { path: 'components', title: 'Components', loadComponent: () => import('./pages/components').then((m) => m.Components) },
  { path: 'screens', title: 'Screens', loadComponent: () => import('./pages/screens').then((m) => m.Screens) },
  { path: '**', redirectTo: 'foundations' },
];
