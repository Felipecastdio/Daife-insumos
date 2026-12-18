import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { IVA_PORCENTAJE } from '../../../config/app.constants';
import { ProductoVenta, VentaHistorial } from '../../../models/venta.model';
import { VentasService } from '../../../services/ventas.service';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './ventas.component.html',
  styleUrl: './ventas.component.css',
})
export class VentasComponent implements OnInit {
  private readonly ventasService = inject(VentasService);

  public readonly pestanaActiva = signal('Registro de Venta');
  public readonly ventaConfirmada = signal(false);
  public readonly cantidadesSeleccionadas = signal<Record<string, number>>({});
  public readonly productos = signal<ProductoVenta[]>([]);
  public readonly historialVentas = signal<VentaHistorial[]>([]);
  public readonly porcentajeIvaAplicado = IVA_PORCENTAJE * 100;

  public readonly subtotalVenta = computed(() =>
    this.productos().reduce(
      (acumulado, producto) =>
        acumulado +
        (this.cantidadesSeleccionadas()[producto.codigoSku] ?? 0) *
          producto.precioUnitario,
      0
    )
  );

  public readonly valorIva = computed(() => this.subtotalVenta() * IVA_PORCENTAJE);
  public readonly totalConIva = computed(
    () => this.subtotalVenta() + this.valorIva()
  );

  public ngOnInit(): void {
    this.cargarDatosVentas();
  }

  /**
   * Consulta los productos disponibles para venta y el historial de transacciones.
   */
  public cargarDatosVentas(): void {
    this.ventasService.obtenerProductosVenta().subscribe({
      next: (listaProductos) => this.productos.set(listaProductos),
      error: (errorConsulta) => console.error(errorConsulta),
    });

    this.ventasService.obtenerHistorialVentas().subscribe({
      next: (listaHistorial) => this.historialVentas.set(listaHistorial),
      error: (errorConsulta) => console.error(errorConsulta),
    });
  }

  /**
   * Obtiene la cantidad seleccionada para un insumo especifico.
   * @param codigoSku Identificador unico del producto.
   * @returns Cantidad numerica seleccionada.
   */
  public obtenerCantidad(codigoSku: string): number {
    return this.cantidadesSeleccionadas()[codigoSku] ?? 0;
  }

  /**
   * Incrementa o decrementa la cantidad de un insumo en el carrito de venta.
   * @param codigoSku Identificador unico del producto.
   * @param variacion Valor a sumar o restar en la cantidad.
   */
  public modificarCantidad(codigoSku: string, variacion: number): void {
    this.cantidadesSeleccionadas.update((mapaActual) => ({
      ...mapaActual,
      [codigoSku]: Math.max(0, (mapaActual[codigoSku] ?? 0) + variacion),
    }));
  }

  /**
   * Cambia la pestana visible en el modulo de ventas.
   * @param nuevaPestana Nombre de la pestana seleccionada.
   */
  public cambiarPestana(nuevaPestana: string): void {
    this.pestanaActiva.set(nuevaPestana);
    this.ventaConfirmada.set(false);
  }

  /**
   * Confirma el registro de la venta actual.
   */
  public registrarVenta(): void {
    this.ventaConfirmada.set(true);
  }
}
