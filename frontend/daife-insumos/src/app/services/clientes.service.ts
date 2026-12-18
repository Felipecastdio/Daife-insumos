import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, throwError } from 'rxjs';
import { URL_API_BASE } from '../config/app.constants';
import { Cliente, HistorialCliente } from '../models/cliente.model';

export const URL_ENDPOINT_CLIENTES = `${URL_API_BASE}/clientes.php`;

@Injectable({
  providedIn: 'root',
})
export class ClientesService {
  private readonly httpCliente = inject(HttpClient);

  private readonly clientesLocal: Cliente[] = [
    {
      idCliente: 'CLT-001',
      nombreCliente: 'Ana Garcia',
      tallerCliente: 'Moda Sur',
      telefonoCliente: '310 234 5678',
      comprasRealizadas: 14,
    },
    {
      idCliente: 'CLT-002',
      nombreCliente: 'Pedro Ruiz',
      tallerCliente: 'Textiles Ruiz',
      telefonoCliente: '313 987 6543',
      comprasRealizadas: 8,
    },
    {
      idCliente: 'CLT-003',
      nombreCliente: 'Sandra Mora',
      tallerCliente: 'Creaciones Mora',
      telefonoCliente: '318 654 3210',
      comprasRealizadas: 11,
    },
    {
      idCliente: 'CLT-004',
      nombreCliente: 'Jorge Diaz',
      tallerCliente: 'Taller Diaz',
      telefonoCliente: '321 445 7890',
      comprasRealizadas: 5,
    },
  ];

  private readonly historialLocal: HistorialCliente[] = [
    {
      folioVenta: 'VNT-2024-089',
      fechaVenta: '20/09/2024',
      nombreCliente: 'Ana Garcia',
      nombreInsumo: 'Hilo Poliester Negro #40',
      montoTotal: '$12,500',
    },
    {
      folioVenta: 'VNT-2024-088',
      fechaVenta: '19/09/2024',
      nombreCliente: 'Pedro Ruiz',
      nombreInsumo: 'Aguja Industrial #18',
      montoTotal: '$4,200',
    },
    {
      folioVenta: 'VNT-2024-087',
      fechaVenta: '19/09/2024',
      nombreCliente: 'Sandra Mora',
      nombreInsumo: 'Elastico 2cm Negro',
      montoTotal: '$9,800',
    },
  ];

  /**
   * Consulta el directorio de clientes registrados.
   * @returns Observable con el listado de clientes.
   */
  public obtenerClientes(): Observable<Cliente[]> {
    return of(this.clientesLocal).pipe(
      catchError((errorHttp) => {
        console.error('Fallo al consultar clientes:', errorHttp);
        return throwError(
          () => new Error('No fue posible cargar el directorio de clientes.')
        );
      })
    );
  }

  /**
   * Consulta el historial reciente de pedidos por cliente.
   * @returns Observable con el historial de compras.
   */
  public obtenerHistorialClientes(): Observable<HistorialCliente[]> {
    return of(this.historialLocal).pipe(
      catchError((errorHttp) => {
        console.error('Fallo al consultar historial de clientes:', errorHttp);
        return throwError(
          () => new Error('No fue posible cargar el historial de pedidos.')
        );
      })
    );
  }
}
