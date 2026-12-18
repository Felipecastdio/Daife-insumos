import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  public readonly tituloCabecera = input('DAIFE Insumos');
  public readonly menuAbierto = input(true);
  public readonly alternarMenu = output<void>();
}
