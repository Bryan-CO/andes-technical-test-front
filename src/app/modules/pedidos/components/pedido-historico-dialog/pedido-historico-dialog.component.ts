import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';

import { HistoricoEstado } from '../../models/historico-estado.model';
import { etiquetaEstado } from '../../utils/pedido-estado-flow.util';

@Component({
  selector: 'app-pedido-historico-dialog',
  imports: [DatePipe],
  templateUrl: './pedido-historico-dialog.component.html',
})
export class PedidoHistoricoDialogComponent {
  readonly visible = input(false);
  readonly cargando = input(false);
  readonly error = input<string | null>(null);
  readonly historico = input<HistoricoEstado[]>([]);

  readonly cerrar = output<void>();

  protected etiqueta(estado: HistoricoEstado['estado']): string {
    return etiquetaEstado(estado);
  }

  protected onCerrar(): void {
    this.cerrar.emit();
  }
}
