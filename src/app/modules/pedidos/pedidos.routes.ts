import { Routes } from '@angular/router';

export const PEDIDOS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/pedidos-list/pedidos-list.component').then((m) => m.PedidosListComponent),
  },
  {
    path: 'nuevo',
    loadComponent: () =>
      import('./pages/pedido-form/pedido-form.component').then((m) => m.PedidoFormComponent),
  },
  {
    path: ':id/editar',
    loadComponent: () =>
      import('./pages/pedido-form/pedido-form.component').then((m) => m.PedidoFormComponent),
  },
];
