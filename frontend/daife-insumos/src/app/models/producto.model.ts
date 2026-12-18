/**
 * Representa un insumo del catalogo comercial de DAIFE Insumos.
 */
export interface ProductoCatalogo {
  codigoSku: string;
  nombreProducto: string;
  categoriaProducto: string;
  precioFormateado: string;
  precioUnitario: number;
  stockDisponible: number;
}
