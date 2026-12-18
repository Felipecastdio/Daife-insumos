import { Component, OnInit, inject, signal } from '@angular/core';
import { OrdenCompra } from '../../../models/compra.model';
import { ComprasService } from '../../../services/compras.service';

@Component({
  selector: 'app-compras',
  standalone: true,
  templateUrl: './compras.component.html',
  styleUrl: './compras.component.css',
})
export class ComprasComponent implements OnInit {
  private readonly comprasService = inject(ComprasService);

  public readonly registroGuardado = signal(false);
  public readonly ordenesCompra = signal<OrdenCompra[]>([]);

  public ngOnInit(): void {
    this.cargarOrdenesCompra();
  }

  /**
   * Consulta el listado de ordenes de compra desde el servicio.
   */
  public cargarOrdenesCompra(): void {
    this.comprasService.obtenerOrdenesCompra().subscribe({
      next: (listaOrdenes) => this.ordenesCompra.set(listaOrdenes),
      error: (errorConsulta) => console.error(errorConsulta),
    });
  }

  /**
   * Registra la nueva orden de compra en la interfaz.
   */
  public registrarOrdenCompra(): void {
    this.registroGuardado.set(true);
  }
}
