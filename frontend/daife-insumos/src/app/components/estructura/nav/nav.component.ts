import { Component, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

interface EntradaNavegacion {
  rutaEnlace: string;
  etiquetaMenu: string;
  iconoMenu: string;
}

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css',
})
export class NavComponent {
  private readonly enrutador = inject(Router);
  public readonly menuAbierto = input(true);

  public readonly elementosMenu: EntradaNavegacion[] = [
    { etiquetaMenu: 'Dashboard', rutaEnlace: '/dashboard', iconoMenu: '📊' },
    { etiquetaMenu: 'Panel de Datos', rutaEnlace: '/panel-datos', iconoMenu: '📈' },
    { etiquetaMenu: 'Gestion de Usuarios', rutaEnlace: '/usuarios', iconoMenu: '👥' },
    { etiquetaMenu: 'Ventas', rutaEnlace: '/ventas', iconoMenu: '🛒' },
    { etiquetaMenu: 'Inventario', rutaEnlace: '/inventario', iconoMenu: '📦' },
    { etiquetaMenu: 'Productos', rutaEnlace: '/productos', iconoMenu: '🧵' },
    { etiquetaMenu: 'Proveedores', rutaEnlace: '/proveedores', iconoMenu: '🚚' },
    { etiquetaMenu: 'Clientes', rutaEnlace: '/clientes', iconoMenu: '👤' },
    { etiquetaMenu: 'Reportes', rutaEnlace: '/reportes', iconoMenu: '📊' },
    { etiquetaMenu: 'Compras', rutaEnlace: '/compras', iconoMenu: '🧾' },
    { etiquetaMenu: 'Configuracion', rutaEnlace: '/configuracion', iconoMenu: '⚙️' },
  ];

  /**
   * Cierra la sesion activa y redirige a la pantalla de inicio de sesion.
   */
  public cerrarSesion(): void {
    this.enrutador.navigate(['/login']);
  }
}
