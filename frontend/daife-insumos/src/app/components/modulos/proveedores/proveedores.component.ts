import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CompraProveedor, Proveedor } from '../../../models/proveedor.model';
import { ProveedoresService } from '../../../services/proveedores.service';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  templateUrl: './proveedores.component.html',
  styleUrl: './proveedores.component.css',
})
export class ProveedoresComponent implements OnInit {
  private readonly proveedoresService = inject(ProveedoresService);

  public readonly pestanaActiva = signal('Directorio de Proveedores');
  public readonly registroGuardado = signal(false);
  public readonly textoBusqueda = signal('');
  public readonly proveedores = signal<Proveedor[]>([]);
  public readonly historialCompras = signal<CompraProveedor[]>([]);

  public readonly proveedoresFiltrados = computed(() => {
    const criterio = this.textoBusqueda().trim().toLowerCase();
    const listaActual = this.proveedores();
    if (!criterio) {
      return listaActual;
    }
    return listaActual.filter(
      (proveedor) =>
        proveedor.nombreProveedor.toLowerCase().includes(criterio) ||
        proveedor.personaContacto.toLowerCase().includes(criterio) ||
        proveedor.insumosPrincipales.toLowerCase().includes(criterio)
    );
  });

  public ngOnInit(): void {
    this.cargarDatosProveedores();
  }

  /**
   * Consulta el directorio de proveedores y el historial de compras.
   */
  public cargarDatosProveedores(): void {
    this.proveedoresService.obtenerProveedores().subscribe({
      next: (listaProveedores) => this.proveedores.set(listaProveedores),
      error: (errorConsulta) => console.error(errorConsulta),
    });

    this.proveedoresService.obtenerHistorialCompras().subscribe({
      next: (listaCompras) => this.historialCompras.set(listaCompras),
      error: (errorConsulta) => console.error(errorConsulta),
    });
  }

  /**
   * Cambia la pestana activa del modulo de proveedores.
   * @param nuevaPestana Nombre de la pestana seleccionada.
   */
  public cambiarPestana(nuevaPestana: string): void {
    this.pestanaActiva.set(nuevaPestana);
    this.registroGuardado.set(false);
  }

  /**
   * Confirma el guardado del nuevo proveedor.
   */
  public registrarProveedor(): void {
    this.registroGuardado.set(true);
  }
}
