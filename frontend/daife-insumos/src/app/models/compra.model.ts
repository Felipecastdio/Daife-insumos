/**
 * Estados posibles de una orden de compra a proveedores.
 */
export type EstadoCompra = 'Recibida' | 'Pendiente';

/**
 * Representa una orden de compra registrada en el sistema.
 */
export interface OrdenCompra {
  folioCompra: string;
  fechaCompra: string;
  nombreProveedor: string;
  nombreInsumo: string;
  cantidadSolicitada: number;
  costoTotal: string;
  estadoCompra: EstadoCompra;
}
