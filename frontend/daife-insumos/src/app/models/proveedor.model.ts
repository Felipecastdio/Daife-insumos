/**
 * Representa un proveedor activo de insumos de confeccion y calzado.
 */
export interface Proveedor {
  idProveedor: string;
  nombreProveedor: string;
  personaContacto: string;
  telefonoProveedor: string;
  insumosPrincipales: string;
}

/**
 * Representa el historial de ordenes realizadas a un proveedor.
 */
export interface CompraProveedor {
  folioCompra: string;
  fechaCompra: string;
  nombreProveedor: string;
  costoTotal: string;
  estadoEntrega: 'Recibido' | 'En transito';
}
