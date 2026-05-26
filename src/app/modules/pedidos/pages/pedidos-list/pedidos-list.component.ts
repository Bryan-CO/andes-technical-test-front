import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

import { PedidoHistoricoDialogComponent } from '../../components/pedido-historico-dialog/pedido-historico-dialog.component';
import { PedidoEstadoSelectComponent } from '../../components/pedido-estado-select/pedido-estado-select.component';
import { HistoricoEstado } from '../../models/historico-estado.model';
import { PedidoEstado } from '../../models/pedido-estado.enum';
import { Pedido } from '../../models/pedido.model';
import { PedidosApiService } from '../../services/pedidos-api.service';
import { puedeTransicionar } from '../../utils/pedido-estado-flow.util';

@Component({
  selector: 'app-pedidos-list',
  imports: [RouterLink, DatePipe, PedidoEstadoSelectComponent, PedidoHistoricoDialogComponent],
  templateUrl: './pedidos-list.component.html',
})
export class PedidosListComponent implements OnInit {
  private readonly pedidosApi = inject(PedidosApiService);

  protected readonly pedidos = signal<Pedido[]>([]);
  protected readonly cargando = signal(false);
  protected readonly mensajeError = signal<string | null>(null);
  protected readonly pedidoActualizandoId = signal<number | null>(null);
  protected readonly eliminandoId = signal<number | null>(null);

  protected readonly historicoVisible = signal(false);
  protected readonly historicoCargando = signal(false);
  protected readonly historicoError = signal<string | null>(null);
  protected readonly historicoRegistros = signal<HistoricoEstado[]>([]);

  ngOnInit(): void {
    this.cargarPedidos();
  }

  protected cargarPedidos(): void {
    this.cargando.set(true);
    this.mensajeError.set(null);

    this.pedidosApi
      .listar()
      .pipe(finalize(() => this.cargando.set(false)))
      .subscribe({
        next: (pedidos) => this.pedidos.set(pedidos),
        error: () => this.mensajeError.set('No se pudieron cargar los pedidos.'),
      });
  }

  protected cambiarEstado(pedido: Pedido, nuevoEstado: PedidoEstado): void {
    if (!puedeTransicionar(pedido.estado, nuevoEstado)) {
      this.mensajeError.set('Transición de estado no permitida.');
      return;
    }

    this.pedidoActualizandoId.set(pedido.id);
    this.mensajeError.set(null);

    this.pedidosApi
      .actualizarEstado(pedido.id, { estado: nuevoEstado })
      .pipe(finalize(() => this.pedidoActualizandoId.set(null)))
      .subscribe({
        next: (actualizado) => {
          this.pedidos.update((lista) =>
            lista.map((item) => (item.id === actualizado.id ? actualizado : item)),
          );
        },
        error: () =>
          this.mensajeError.set('No se pudo actualizar el estado. Verifica el flujo permitido.'),
      });
  }

  protected verHistorico(pedido: Pedido): void {
    this.historicoVisible.set(true);
    this.historicoCargando.set(true);
    this.historicoError.set(null);
    this.historicoRegistros.set([]);

    this.pedidosApi
      .obtenerHistoricoEstado(pedido.id)
      .pipe(finalize(() => this.historicoCargando.set(false)))
      .subscribe({
        next: (registros) => this.historicoRegistros.set(registros),
        error: () => this.historicoError.set('No se pudo cargar el historial del pedido.'),
      });
  }

  protected cerrarHistorico(): void {
    this.historicoVisible.set(false);
    this.historicoRegistros.set([]);
    this.historicoError.set(null);
  }

  protected eliminar(pedido: Pedido): void {
    if (!confirm(`¿Eliminar el pedido ${pedido.numeroPedido}?`)) {
      return;
    }

    this.eliminandoId.set(pedido.id);
    this.mensajeError.set(null);

    this.pedidosApi
      .eliminar(pedido.id)
      .pipe(finalize(() => this.eliminandoId.set(null)))
      .subscribe({
        next: () => {
          this.pedidos.update((lista) => lista.filter((item) => item.id !== pedido.id));
        },
        error: () => this.mensajeError.set('No se pudo eliminar el pedido.'),
      });
  }
}
