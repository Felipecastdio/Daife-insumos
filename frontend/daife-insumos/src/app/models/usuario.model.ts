/**
 * Representa un usuario con acceso al sistema DAIFE Insumos.
 */
export interface Usuario {
  idUsuario: string;
  nombreUsuario: string;
  correoUsuario: string;
  rolUsuario: string;
  estadoUsuario: 'Activo' | 'Inactivo';
}

/**
 * Representa un rol y su nivel de permisos en el sistema.
 */
export interface RolSistema {
  nombreRol: string;
  usuariosAsignados: number;
  cantidadPermisos: string;
  estadoRol: 'Activo';
}
