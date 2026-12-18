import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { NavComponent } from './nav/nav.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, NavComponent, FooterComponent],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css',
})
export class MainComponent {
  public readonly menuAbierto = signal(true);

  /**
   * Alterna el estado de visibilidad de la barra lateral de navegacion.
   */
  public cambiarEstadoMenu(): void {
    this.menuAbierto.update((estadoActual) => !estadoActual);
  }
}
