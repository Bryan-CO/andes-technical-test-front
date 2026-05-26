import { Component, computed, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { PedidoEstado } from '../../models/pedido-estado.enum';
import {
  esEstadoFinal,
  etiquetaEstado,
  obtenerEstadosPermitidos,
  puedeTransicionar,
} from '../../utils/pedido-estado-flow.util';

@Component({
  selector: 'app-pedido-estado-select',
  imports: [FormsModule],
  templateUrl: './pedido-estado-select.component.html',
})
export class PedidoEstadoSelectComponent {
  readonly estadoActual = input.required<PedidoEstado>();
  readonly deshabilitado = input(false);
  readonly actualizando = input(false);

  readonly estadoCambiado = output<PedidoEstado>();

  protected readonly estadosPermitidos = computed(() =>
    obtenerEstadosPermitidos(this.estadoActual()),
  );

  protected readonly esFinal = computed(() => esEstadoFinal(this.estadoActual()));

  protected etiqueta(estado: PedidoEstado): string {
    return etiquetaEstado(estado);
  }

  protected onEstadoChange(nuevoEstado: PedidoEstado): void {
    if (nuevoEstado === this.estadoActual()) {
      return;
    }

    if (!puedeTransicionar(this.estadoActual(), nuevoEstado)) {
      return;
    }

    this.estadoCambiado.emit(nuevoEstado);
  }
}
