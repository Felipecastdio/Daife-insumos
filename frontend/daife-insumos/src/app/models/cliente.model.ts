/**
 * Representa un cliente o taller registrado en DAIFE Insumos.
 */
export interface Cliente {
  idCliente: string;
  nombreCliente: string;
  tallerCliente: string;
  telefonoCliente: string;
  comprasRealizadas: number;
}

/**
 * Representa un registro en el historial de pedidos de un cliente.
 */
export interface HistorialCliente {
  folioVenta: string;
  fechaVenta: string;
  nombreCliente: string;
  nombreInsumo: string;
  montoTotal: string;
}
