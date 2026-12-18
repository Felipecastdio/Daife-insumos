import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, throwError } from 'rxjs';
import { URL_API_BASE } from '../config/app.constants';
import { ProductoVenta, VentaHistorial } from '../models/venta.model';

export const URL_ENDPOINT_VENTAS = `${URL_API_BASE}/ventas.php`;

@Injectable({
  providedIn: 'root',
})
export class VentasService {
  private readonly httpCliente = inject(HttpClient);

  private readonly productosVentaLocal: ProductoVenta[] = [
    { codigoSku: 'PRD-001', nombreProducto: 'Aguja Industrial #18', precioUnitario: 420 },
    { codigoSku: 'PRD-002', nombreProducto: 'Botones Plastico 15mm', precioUnitario: 580 },
    { codigoSku: 'PRD-003', nombreProducto: 'Hilo Poliester Negro #40', precioUnitario: 760 },
    { codigoSku: 'PRD-004', nombreProducto: 'Elastico 2cm Negro', precioUnitario: 390 },
  ];

  private readonly historialVentasLocal: VentaHistorial[] = [
    {
      folioVenta: 'VNT-2024-089',
      fechaVenta: '20/09/2024',
      nombreVendedor: 'Carlos Lopez',
      nombreCliente: 'Ana Garcia',
      totalVenta: '$12,500',
      estadoVenta: 'Completado',
    },
    {
      folioVenta: 'VNT-2024-088',
      fechaVenta: '19/09/2024',
      nombreVendedor: 'Maria Torres',
      nombreCliente: 'Pedro Ruiz',
      totalVenta: '$4,200',
      estadoVenta: 'Completado',
    },
    {
      folioVenta: 'VNT-2024-087',
      fechaVenta: '19/09/2024',
      nombreVendedor: 'Luis Martinez',
      nombreCliente: 'Sandra Mora',
      totalVenta: '$9,800',
      estadoVenta: 'Pendiente',
    },
    {
      folioVenta: 'VNT-2024-086',
      fechaVenta: '18/09/2024',
      nombreVendedor: 'Ana Garcia',
      nombreCliente: 'Jorge Diaz',
      totalVenta: '$2,100',
      estadoVenta: 'Completado',
    },
  ];

  /**
   * Obtiene los insumos disponibles para facturacion en punto de venta.
   * @returns Observable con los productos disponibles para vender.
   */
  public obtenerProductosVenta(): Observable<ProductoVenta[]> {
    return of(this.productosVentaLocal).pipe(
      catchError((errorHttp) => {
        console.error('Error al cargar productos de venta:', errorHttp);
        return throwError(
          () => new Error('No fue posible cargar los insumos para venta.')
        );
      })
    );
  }

  /**
   * Consulta el historial de ventas registradas.
   * @returns Observable con el listado historico de ventas.
   */
  public obtenerHistorialVentas(): Observable<VentaHistorial[]> {
    return of(this.historialVentasLocal).pipe(
      catchError((errorHttp) => {
        console.error('Error al cargar historial de ventas:', errorHttp);
        return throwError(
          () => new Error('No fue posible consultar el historial de ventas.')
        );
      })
    );
  }
}
