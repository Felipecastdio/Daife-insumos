import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, throwError } from 'rxjs';
import { URL_API_BASE } from '../config/app.constants';
import { CompraProveedor, Proveedor } from '../models/proveedor.model';

export const URL_ENDPOINT_PROVEEDORES = `${URL_API_BASE}/proveedores.php`;

@Injectable({
  providedIn: 'root',
})
export class ProveedoresService {
  private readonly httpCliente = inject(HttpClient);

  private readonly proveedoresLocal: Proveedor[] = [
    {
      idProveedor: 'PRV-001',
      nombreProveedor: 'Hilos y Herrajes Bogota',
      personaContacto: 'Diana Suarez',
      telefonoProveedor: '311 420 8890',
      insumosPrincipales: 'Hilo Poliester #40, Agujas',
    },
    {
      idProveedor: 'PRV-002',
      nombreProveedor: 'Botoneria del Centro',
      personaContacto: 'Oscar Rojas',
      telefonoProveedor: '320 715 3341',
      insumosPrincipales: 'Botones Plastico, Cierres',
    },
    {
      idProveedor: 'PRV-003',
      nombreProveedor: 'Elasticos y Sesgos DAIFE',
      personaContacto: 'Paola Nieto',
      telefonoProveedor: '315 890 1120',
      insumosPrincipales: 'Elastico 2cm, Sesgo licrado',
    },
  ];

  private readonly historialComprasLocal: CompraProveedor[] = [
    {
      folioCompra: 'CMP-2024-041',
      fechaCompra: '18/09/2024',
      nombreProveedor: 'Hilos y Herrajes Bogota',
      costoTotal: '$340,000',
      estadoEntrega: 'Recibido',
    },
    {
      folioCompra: 'CMP-2024-042',
      fechaCompra: '20/09/2024',
      nombreProveedor: 'Botoneria del Centro',
      costoTotal: '$195,500',
      estadoEntrega: 'En transito',
    },
  ];

  /**
   * Obtiene el directorio de proveedores activos.
   * @returns Observable con el listado de proveedores.
   */
  public obtenerProveedores(): Observable<Proveedor[]> {
    return of(this.proveedoresLocal).pipe(
      catchError((errorHttp) => {
        console.error('Error al consultar proveedores:', errorHttp);
        return throwError(
          () => new Error('No fue posible cargar los proveedores.')
        );
      })
    );
  }

  /**
   * Consulta el historial de ordenes de compra a proveedores.
   * @returns Observable con el historial de compras.
   */
  public obtenerHistorialCompras(): Observable<CompraProveedor[]> {
    return of(this.historialComprasLocal).pipe(
      catchError((errorHttp) => {
        console.error('Error al consultar historial de compras:', errorHttp);
        return throwError(
          () => new Error('No fue posible cargar el historial de compras.')
        );
      })
    );
  }
}
