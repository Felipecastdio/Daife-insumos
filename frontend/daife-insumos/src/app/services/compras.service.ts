import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, throwError } from 'rxjs';
import { URL_API_BASE } from '../config/app.constants';
import { OrdenCompra } from '../models/compra.model';

export const URL_ENDPOINT_COMPRAS = `${URL_API_BASE}/compras.php`;

@Injectable({
  providedIn: 'root',
})
export class ComprasService {
  private readonly httpCliente = inject(HttpClient);

  private readonly comprasLocal: OrdenCompra[] = [
    {
      folioCompra: 'CMP-2024-041',
      fechaCompra: '18/09/2024',
      nombreProveedor: 'Hilos y Herrajes Bogota',
      nombreInsumo: 'Hilo Poliester #40',
      cantidadSolicitada: 120,
      costoTotal: '$340,000',
      estadoCompra: 'Recibida',
    },
    {
      folioCompra: 'CMP-2024-042',
      fechaCompra: '20/09/2024',
      nombreProveedor: 'Botoneria del Centro',
      nombreInsumo: 'Botones Plastico 15mm',
      cantidadSolicitada: 80,
      costoTotal: '$195,500',
      estadoCompra: 'Pendiente',
    },
  ];

  /**
   * Consulta las ordenes de compra registradas en el sistema.
   * @returns Observable con el arreglo de ordenes de compra.
   */
  public obtenerOrdenesCompra(): Observable<OrdenCompra[]> {
    return of(this.comprasLocal).pipe(
      catchError((errorHttp) => {
        console.error('Error al consultar ordenes de compra:', errorHttp);
        return throwError(
          () => new Error('No fue posible cargar las ordenes de compra.')
        );
      })
    );
  }
}
