export enum PedidoEstado {
  Pendiente = 'PENDIENTE',
  Almacen = 'EN_ALMACEN',
  EnReparto = 'EN_REPARTO',
  Entregado = 'ENTREGADO',
}

export const PEDIDO_ESTADO_ORDEN: readonly PedidoEstado[] = [
  PedidoEstado.Pendiente,
  PedidoEstado.Almacen,
  PedidoEstado.EnReparto,
  PedidoEstado.Entregado,
] as const;

export const PEDIDO_ESTADO_LABELS: Record<PedidoEstado, string> = {
  [PedidoEstado.Pendiente]: 'Pendiente',
  [PedidoEstado.Almacen]: 'Almacén',
  [PedidoEstado.EnReparto]: 'En reparto',
  [PedidoEstado.Entregado]: 'Entregado',
};
