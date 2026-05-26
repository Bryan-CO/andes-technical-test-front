import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiClient } from '../../../core/http/api-client.service';
import { HistoricoEstado } from '../models/historico-estado.model';
import { ActualizarEstadoPayload, Pedido, PedidoPayload } from '../models/pedido.model';

@Injectable({ providedIn: 'root' })
export class PedidosApiService {
  private readonly api = inject(ApiClient);
  private readonly resourcePath = 'pedidos';

  listar(): Observable<Pedido[]> {
    return this.api.get<Pedido[]>(this.resourcePath);
  }

  obtenerPorId(id: string): Observable<Pedido> {
    return this.api.get<Pedido>(`${this.resourcePath}/${id}`);
  }

  crear(payload: PedidoPayload): Observable<Pedido> {
    return this.api.post<Pedido>(this.resourcePath, payload);
  }

  actualizar(id: number, payload: PedidoPayload): Observable<Pedido> {
    return this.api.put<Pedido>(`${this.resourcePath}/${id}`, payload);
  }

  eliminar(id: number): Observable<void> {
    return this.api.delete<void>(`${this.resourcePath}/${id}`);
  }

  actualizarEstado(id: number, payload: ActualizarEstadoPayload): Observable<Pedido> {
    return this.api.patch<Pedido>(`${this.resourcePath}/${id}/cambiar-estado`, payload);
  }

  obtenerHistoricoEstado(id: number): Observable<HistoricoEstado[]> {
    return this.api.get<HistoricoEstado[]>(`${this.resourcePath}/${id}/historico-estados`);
  }
}
