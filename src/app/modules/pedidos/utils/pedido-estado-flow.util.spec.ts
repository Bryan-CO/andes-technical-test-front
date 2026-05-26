import { PedidoEstado } from '../models/pedido-estado.enum';
import {
  obtenerSiguienteEstado,
  puedeTransicionar,
} from './pedido-estado-flow.util';

describe('pedido-estado-flow', () => {
  it('permite solo la transición al siguiente estado', () => {
    expect(puedeTransicionar(PedidoEstado.Pendiente, PedidoEstado.Almacen)).toBe(true);
    expect(puedeTransicionar(PedidoEstado.Pendiente, PedidoEstado.Entregado)).toBe(false);
  });

  it('retorna null cuando el pedido ya fue entregado', () => {
    expect(obtenerSiguienteEstado(PedidoEstado.Entregado)).toBeNull();
  });
});
