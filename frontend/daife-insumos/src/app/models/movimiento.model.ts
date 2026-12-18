export type ModuloMovimiento = 'Ventas' | 'Compras' | 'Inventario';
export type EstadoMovimiento = 'Completado' | 'Pendiente' | 'Stock bajo';

/**
 * Representa un registro consolidado para el panel de consulta de datos.
 */
export interface MovimientoDato {
  folioMovimiento: string;
  moduloOrigen: ModuloMovimiento;
  detalleMovimiento: string;
  valorMovimiento: string;
  estadoMovimiento: EstadoMovimiento;
}
