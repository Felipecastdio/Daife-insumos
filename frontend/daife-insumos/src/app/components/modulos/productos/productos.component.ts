import { Component, OnInit, inject, signal } from '@angular/core';
import { ProductoCatalogo } from '../../../models/producto.model';
import { ProductosService } from '../../../services/productos.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css',
})
export class ProductosComponent implements OnInit {
  private readonly productosService = inject(ProductosService);

  public readonly pestanaActiva = signal('Registro de Productos');
  public readonly registroGuardado = signal(false);
  public readonly productos = signal<ProductoCatalogo[]>([]);

  public ngOnInit(): void {
    this.cargarCatalogoProductos();
  }

  /**
   * Carga el catalogo de productos desde el servicio correspondiente.
   */
  public cargarCatalogoProductos(): void {
    this.productosService.obtenerCatalogoProductos().subscribe({
      next: (listaProductos) => this.productos.set(listaProductos),
      error: (errorConsulta) => console.error(errorConsulta),
    });
  }

  /**
   * Cambia la pestana activa del modulo de productos.
   * @param nuevaPestana Nombre de la pestana seleccionada.
   */
  public cambiarPestana(nuevaPestana: string): void {
    this.pestanaActiva.set(nuevaPestana);
    this.registroGuardado.set(false);
  }

  /**
   * Confirma el registro o actualizacion de precio del producto.
   */
  public guardarProducto(): void {
    this.registroGuardado.set(true);
  }
}
