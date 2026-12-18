import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, throwError } from 'rxjs';
import { URL_API_BASE } from '../config/app.constants';
import { AlertaStock, ProductoInventario } from '../models/inventario.model';

export const URL_ENDPOINT_INVENTARIO = `${URL_API_BASE}/inventario.php`;

@Injectable({
  providedIn: 'root',
})
export class InventarioService {
  private readonly httpCliente = inject(HttpClient);

  private readonly inventarioLocal: ProductoInventario[] = [
    {
      idProducto: '1',
      codigoSku: 'PRD-001',
      nombreProducto: 'Aguja Industrial #18',
      stockDisponible: 45,
      stockMinimo: 10,
      precioUnitario: 420,
      estadoStock: 'Normal',
    },
    {
      idProducto: '2',
      codigoSku: 'PRD-002',
      nombreProducto: 'Botones Plastico 15mm',
      stockDisponible: 6,
      stockMinimo: 15,
      precioUnitario: 580,
      estadoStock: 'Stock Bajo',
    },
    {
      idProducto: '3',
      codigoSku: 'PRD-003',
      nombreProducto: 'Hilo Poliester Negro #40',
      stockDisponible: 30,
      stockMinimo: 8,
      precioUnitario: 760,
      estadoStock: 'Normal',
    },
    {
      idProducto: '4',
      codigoSku: 'PRD-004',
      nombreProducto: 'Elastico 2cm Negro',
      stockDisponible: 5,
      stockMinimo: 12,
      precioUnitario: 390,
      estadoStock: 'Stock Bajo',
    },
  ];

  /**
   * Consulta el listado de productos disponibles en el inventario.
   * @returns Observable con el arreglo de productos registrados.
   */
  public obtenerProductosDisponibles(): Observable<ProductoInventario[]> {
    return of(this.inventarioLocal).pipe(
      catchError((errorHttp) => {
        console.error('Fallo al consultar el inventario:', errorHttp);
        return throwError(
          () => new Error('No fue posible cargar los productos en este momento.')
        );
      })
    );
  }

  /**
   * Obtiene las alertas activas de productos por debajo del stock minimo.
   * @returns Arreglo de alertas de inventario.
   */
  public obtenerAlertasStock(): AlertaStock[] {
    return this.inventarioLocal
      .filter((item) => item.stockDisponible < item.stockMinimo)
      .map((item) => ({
        idProducto: item.codigoSku,
        nombreProducto: item.nombreProducto,
        stockActual: item.stockDisponible,
        stockMinimo: item.stockMinimo,
      }));
  }
}
