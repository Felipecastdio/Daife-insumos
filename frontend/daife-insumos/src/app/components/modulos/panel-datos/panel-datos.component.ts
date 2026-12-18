import { Component, computed, signal } from '@angular/core';
import {
  EstadoMovimiento,
  ModuloMovimiento,
  MovimientoDato,
} from '../../../models/movimiento.model';

@Component({
  selector: 'app-panel-datos',
  standalone: true,
  templateUrl: './panel-datos.component.html',
  styleUrl: './panel-datos.component.css',
})
export class PanelDatosComponent {
  public readonly textoBusqueda = signal('');
  public readonly moduloSeleccionado = signal<'Todos' | ModuloMovimiento>('Todos');

  public readonly movimientos: MovimientoDato[] = [
    {
      folioMovimiento: 'VNT-2024-089',
      moduloOrigen: 'Ventas',
      detalleMovimiento: 'Ana Garcia · Hilo Poliester #40',
      valorMovimiento: '$12,500',
      estadoMovimiento: 'Completado',
    },
    {
      folioMovimiento: 'CMP-2024-042',
      moduloOrigen: 'Compras',
      detalleMovimiento: 'Botoneria del Centro · Botones 15mm',
      valorMovimiento: '$195,500',
      estadoMovimiento: 'Pendiente',
    },
    {
      folioMovimiento: 'PRD-004',
      moduloOrigen: 'Inventario',
      detalleMovimiento: 'Elastico 2cm Negro (5 / min. 12)',
      valorMovimiento: '5 und.',
      estadoMovimiento: 'Stock bajo',
    },
  ];

  public readonly movimientosFiltrados = computed(() => {
    const criterioTexto = this.textoBusqueda().trim().toLowerCase();
    const criterioModulo = this.moduloSeleccionado();

    return this.movimientos.filter((movimiento) => {
      const coincideModulo =
        criterioModulo === 'Todos' || movimiento.moduloOrigen === criterioModulo;
      const coincideTexto =
        !criterioTexto ||
        movimiento.folioMovimiento.toLowerCase().includes(criterioTexto) ||
        movimiento.moduloOrigen.toLowerCase().includes(criterioTexto) ||
        movimiento.detalleMovimiento.toLowerCase().includes(criterioTexto) ||
        movimiento.valorMovimiento.toLowerCase().includes(criterioTexto) ||
        movimiento.estadoMovimiento.toLowerCase().includes(criterioTexto);

      return coincideModulo && coincideTexto;
    });
  });

  /**
   * Restablece los criterios de busqueda y filtrado del panel.
   */
  public limpiarFiltros(): void {
    this.textoBusqueda.set('');
    this.moduloSeleccionado.set('Todos');
  }

  /**
   * Retorna la clase CSS correspondiente al estado del movimiento.
   * @param estadoMovimiento Estado actual del registro.
   * @returns Nombre de la clase CSS aplicable.
   */
  public obtenerClaseBadge(estadoMovimiento: EstadoMovimiento): string {
    return estadoMovimiento === 'Completado' ? 'badge-dark' : 'badge-muted';
  }
}
