import { Component, OnInit, inject, signal } from '@angular/core';
import { STOCK_MINIMO_ALERTA } from '../../../config/app.constants';
import {
  AlertaStock,
  ProductoInventario,
} from '../../../models/inventario.model';
import { InventarioService } from '../../../services/inventario.service';

@Component({
  selector: 'app-inventario',
  standalone: true,
  templateUrl: './inventario.component.html',
  styleUrl: './inventario.component.css',
})
export class InventarioComponent implements OnInit {
  private readonly inventarioService = inject(InventarioService);

  public readonly pestanaActiva = signal('Existencias y Movimientos');
  public readonly configuracionGuardada = signal(false);
  public readonly stockMinimoDefecto = STOCK_MINIMO_ALERTA;
  public readonly inventario = signal<ProductoInventario[]>([]);
  public readonly alertas = signal<AlertaStock[]>([]);

  public ngOnInit(): void {
    this.cargarInventario();
  }

  /**
   * Consulta el listado de existencias y alertas activas desde InventarioService.
   */
  public cargarInventario(): void {
    this.inventarioService.obtenerProductosDisponibles().subscribe({
      next: (listaProductos) => this.inventario.set(listaProductos),
      error: (errorConsulta) => console.error(errorConsulta),
    });

    this.alertas.set(this.inventarioService.obtenerAlertasStock());
  }

  /**
   * Cambia la pestana seleccionada en el modulo de inventario.
   * @param nuevaPestana Nombre de la pestana a visualizar.
   */
  public cambiarPestana(nuevaPestana: string): void {
    this.pestanaActiva.set(nuevaPestana);
    this.configuracionGuardada.set(false);
  }

  /**
   * Confirma el guardado de la configuracion de stock minimo.
   */
  public guardarStockMinimo(): void {
    this.configuracionGuardada.set(true);
  }
}
