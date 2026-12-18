import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, throwError } from 'rxjs';
import { URL_API_BASE } from '../config/app.constants';
import { ProductoCatalogo } from '../models/producto.model';

export const URL_ENDPOINT_PRODUCTOS = `${URL_API_BASE}/productos.php`;

@Injectable({
  providedIn: 'root',
})
export class ProductosService {
  private readonly httpCliente = inject(HttpClient);

  private readonly catalogoLocal: ProductoCatalogo[] = [
    {
      codigoSku: 'PRD-001',
      nombreProducto: 'Aguja Industrial #18',
      categoriaProducto: 'Accesorios de Confeccion',
      precioFormateado: '$420',
      precioUnitario: 420,
      stockDisponible: 45,
    },
    {
      codigoSku: 'PRD-002',
      nombreProducto: 'Botones Plastico 15mm',
      categoriaProducto: 'Botones y Cierres',
      precioFormateado: '$580',
      precioUnitario: 580,
      stockDisponible: 6,
    },
    {
      codigoSku: 'PRD-003',
      nombreProducto: 'Hilo Poliester Negro #40',
      categoriaProducto: 'Hilos y Telas',
      precioFormateado: '$760',
      precioUnitario: 760,
      stockDisponible: 30,
    },
    {
      codigoSku: 'PRD-004',
      nombreProducto: 'Elastico 2cm Negro',
      categoriaProducto: 'Accesorios de Confeccion',
      precioFormateado: '$390',
      precioUnitario: 390,
      stockDisponible: 5,
    },
  ];

  /**
   * Consulta el catalogo de insumos registrados en DAIFE Insumos.
   * @returns Observable con el catalogo completo de productos.
   */
  public obtenerCatalogoProductos(): Observable<ProductoCatalogo[]> {
    return of(this.catalogoLocal).pipe(
      catchError((errorHttp) => {
        console.error('Error al cargar catalogo:', errorHttp);
        return throwError(
          () => new Error('No fue posible consultar el catalogo de productos.')
        );
      })
    );
  }
}
