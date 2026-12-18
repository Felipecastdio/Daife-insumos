/**
 * Representa un item seleccionable dentro del formulario de ventas.
 */
export interface ProductoVenta {
  codigoSku: string;
  nombreProducto: string;
  precioUnitario: number;
}

/**
 * Representa una transaccion registrada en el historial de ventas.
 */
export interface VentaHistorial {
  folioVenta: string;
  fechaVenta: string;
  nombreVendedor: string;
  nombreCliente: string;
  totalVenta: string;
  estadoVenta: 'Completado' | 'Pendiente';
}
