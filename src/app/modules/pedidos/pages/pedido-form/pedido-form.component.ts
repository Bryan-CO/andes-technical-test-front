import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';

import { PedidosApiService } from '../../services/pedidos-api.service';

@Component({
  selector: 'app-pedido-form',
  imports: [ReactiveFormsModule],
  templateUrl: './pedido-form.component.html',
})
export class PedidoFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly pedidosApi = inject(PedidosApiService);

  protected readonly esEdicion = signal(false);
  protected readonly cargandoPedido = signal(false);
  protected readonly guardando = signal(false);
  protected readonly mensajeError = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    clienteNombre: ['', [Validators.required, Validators.maxLength(200)]],
    descripcion: ['', [Validators.required, Validators.maxLength(500)]],
    fecha: ['', Validators.required],
  });

  private pedidoId: number | null = null;

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    console.log({ idParam });
    if (idParam) {
      this.esEdicion.set(true);
      this.cargarPedido(idParam);
    }
  }

  protected guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardando.set(true);
    this.mensajeError.set(null);

    const payload = this.form.getRawValue();
    const request$ =
      this.esEdicion() && this.pedidoId
        ? this.pedidosApi.actualizar(this.pedidoId, payload)
        : this.pedidosApi.crear(payload);

    request$.pipe(finalize(() => this.guardando.set(false))).subscribe({
      next: () => this.router.navigate(['/pedidos']),
      error: () => this.mensajeError.set('No se pudo guardar el pedido.'),
    });
  }

  private cargarPedido(id: string): void {
    this.cargandoPedido.set(true);

    this.pedidosApi
      .obtenerPorId(id)
      .pipe(finalize(() => this.cargandoPedido.set(false)))
      .subscribe({
        next: (pedido) => {
          this.form.patchValue({
            clienteNombre: pedido.clienteNombre,
            descripcion: pedido.descripcion,
            fecha: this.aFechaInput(pedido.fechaCreacion),
          });
        },
        error: () => {
          this.mensajeError.set('No se pudo cargar el pedido.');
        },
      });
  }

  private aFechaInput(fecha: string): string {
    const parsed = new Date(fecha);
    if (Number.isNaN(parsed.getTime())) {
      return fecha.slice(0, 10);
    }
    return parsed.toISOString().slice(0, 10);
  }
}
