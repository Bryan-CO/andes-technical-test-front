import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/main-layout/main-layout.component').then((m) => m.MainLayoutComponent),
    children: [
      { path: '', redirectTo: 'pedidos', pathMatch: 'full' },
      {
        path: 'pedidos',
        loadChildren: () =>
          import('./modules/pedidos/pedidos.routes').then((m) => m.PEDIDOS_ROUTES),
      },
    ],
  },
  { path: '**', redirectTo: 'pedidos' },
];
