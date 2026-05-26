import {
  PEDIDO_ESTADO_ORDEN,
  PEDIDO_ESTADO_LABELS,
  PedidoEstado,
} from '../models/pedido-estado.enum';

export function normalizarPedidoEstado(valor: string): PedidoEstado | null {
  const normalizado = valor.trim().toUpperCase().replace(/\s+/g, '_');
  const encontrado = PEDIDO_ESTADO_ORDEN.find((estado) => estado === normalizado);
  return encontrado ?? null;
}

export function obtenerSiguienteEstado(estadoActual: PedidoEstado): PedidoEstado | null {
  const indice = PEDIDO_ESTADO_ORDEN.indexOf(estadoActual);
  if (indice < 0 || indice >= PEDIDO_ESTADO_ORDEN.length - 1) {
    return null;
  }
  return PEDIDO_ESTADO_ORDEN[indice + 1];
}

export function obtenerEstadosPermitidos(estadoActual: PedidoEstado): PedidoEstado[] {
  const siguiente = obtenerSiguienteEstado(estadoActual);
  return siguiente ? [siguiente] : [];
}

export function puedeTransicionar(
  estadoActual: PedidoEstado,
  estadoDestino: PedidoEstado,
): boolean {
  return obtenerEstadosPermitidos(estadoActual).includes(estadoDestino);
}

export function etiquetaEstado(estado: PedidoEstado): string {
  return PEDIDO_ESTADO_LABELS[estado];
}

export function esEstadoFinal(estado: PedidoEstado): boolean {
  return estado === PedidoEstado.Entregado;
}
