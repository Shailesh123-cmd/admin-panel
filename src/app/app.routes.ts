import { Routes } from '@angular/router';
import { AdminLayout } from './layout/admin-layout';

export const routes: Routes = [
  {
    path: '',
    component: AdminLayout,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'courses',
        loadComponent: () =>
          import('./pages/courses/courses').then((m) => m.Courses),
      },
      {
        path: 'videos',
        loadComponent: () =>
          import('./pages/videos/videos').then((m) => m.Videos),
      },
      {
        path: 'students',
        loadComponent: () =>
          import('./pages/students/students').then((m) => m.Students),
      },
      {
        path: 'trainers',
        loadComponent: () =>
          import('./pages/trainers/trainers').then((m) => m.Trainers),
      },
      {
        path: 'certificates',
        loadComponent: () =>
          import('./pages/certificates/certificates').then((m) => m.Certificates),
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./pages/reports/reports').then((m) => m.Reports),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./pages/settings/settings').then((m) => m.Settings),
      },
    ],
  },
];
