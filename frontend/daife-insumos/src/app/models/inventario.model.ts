/**
 * Representa una fila de existencias actuales en el inventario.
 */
export interface ProductoInventario {
  idProducto: string;
  codigoSku: string;
  nombreProducto: string;
  stockDisponible: number;
  stockMinimo: number;
  precioUnitario: number;
  estadoStock: 'Normal' | 'Stock Bajo';
}

/**
 * Representa una alerta activa por nivel minimo de existencias.
 */
export interface AlertaStock {
  idProducto: string;
  nombreProducto: string;
  stockActual: number;
  stockMinimo: number;
}
