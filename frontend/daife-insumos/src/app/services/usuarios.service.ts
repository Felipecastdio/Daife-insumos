import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, throwError } from 'rxjs';
import { URL_API_BASE } from '../config/app.constants';
import { RolSistema, Usuario } from '../models/usuario.model';

export const URL_ENDPOINT_USUARIOS = `${URL_API_BASE}/usuarios.php`;

@Injectable({
  providedIn: 'root',
})
export class UsuariosService {
  private readonly httpCliente = inject(HttpClient);

  private readonly usuariosLocal: Usuario[] = [
    {
      idUsuario: 'USR-001',
      nombreUsuario: 'Felipe Castillo',
      correoUsuario: 'felipe@daife.com',
      rolUsuario: 'Administrador',
      estadoUsuario: 'Activo',
    },
    {
      idUsuario: 'USR-002',
      nombreUsuario: 'Carlos Lopez',
      correoUsuario: 'carlos@daife.com',
      rolUsuario: 'Vendedor',
      estadoUsuario: 'Activo',
    },
    {
      idUsuario: 'USR-003',
      nombreUsuario: 'Maria Torres',
      correoUsuario: 'maria@daife.com',
      rolUsuario: 'Vendedor',
      estadoUsuario: 'Inactivo',
    },
    {
      idUsuario: 'USR-004',
      nombreUsuario: 'Luis Martinez',
      correoUsuario: 'luis@daife.com',
      rolUsuario: 'Vendedor',
      estadoUsuario: 'Activo',
    },
  ];

  private readonly rolesLocal: RolSistema[] = [
    {
      nombreRol: 'Administrador',
      usuariosAsignados: 1,
      cantidadPermisos: '6/6',
      estadoRol: 'Activo',
    },
    {
      nombreRol: 'Vendedor',
      usuariosAsignados: 3,
      cantidadPermisos: '2/6',
      estadoRol: 'Activo',
    },
  ];

  /**
   * Consulta los usuarios registrados en el sistema.
   * @returns Observable con el arreglo de usuarios.
   */
  public obtenerUsuarios(): Observable<Usuario[]> {
    return of(this.usuariosLocal).pipe(
      catchError((errorHttp) => {
        console.error('Error al consultar usuarios:', errorHttp);
        return throwError(
          () => new Error('No fue posible cargar la lista de usuarios.')
        );
      })
    );
  }

  /**
   * Consulta los roles configurados en DAIFE Insumos.
   * @returns Observable con el listado de roles.
   */
  public obtenerRoles(): Observable<RolSistema[]> {
    return of(this.rolesLocal).pipe(
      catchError((errorHttp) => {
        console.error('Error al consultar roles:', errorHttp);
        return throwError(
          () => new Error('No fue posible cargar los roles del sistema.')
        );
      })
    );
  }
}
