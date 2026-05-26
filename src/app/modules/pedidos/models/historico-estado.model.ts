import { PedidoEstado } from './pedido-estado.enum';

export interface HistoricoEstado {
  fechaCambio: string;
  estado: PedidoEstado;
}
