/**
 * Representa una tarjeta de indicador clave (KPI) en el panel general.
 */
export interface ResumenModulo {
  tituloTarjeta: string;
  valorIndicador: string;
  detalleIndicador: string;
  rutaDestino: string;
  textoEnlace: string;
}

/**
 * Representa un movimiento reciente mostrado en el dashboard.
 */
export interface ActividadReciente {
  folioMovimiento: string;
  moduloOrigen: string;
  descripcionMovimiento: string;
  montoMovimiento: string;
  estadoMovimiento: 'Completado' | 'Pendiente' | 'Stock Bajo';
}
