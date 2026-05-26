import { PedidoEstado } from './pedido-estado.enum';

export interface Pedido {
  id: number;
  numeroPedido: string;
  clienteNombre: string;
  estado: PedidoEstado;
  descripcion: string;
  fechaCreacion: string;
}

export interface PedidoPayload {
  clienteNombre: string;
  descripcion: string;
  fecha: string;
}

export interface ActualizarEstadoPayload {
  estado: PedidoEstado;
}
