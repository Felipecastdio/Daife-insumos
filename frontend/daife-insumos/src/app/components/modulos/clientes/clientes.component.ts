import { Component, OnInit, inject, signal } from '@angular/core';
import { Cliente, HistorialCliente } from '../../../models/cliente.model';
import { ClientesService } from '../../../services/clientes.service';

@Component({
  selector: 'app-clientes',
  standalone: true,
  templateUrl: './clientes.component.html',
  styleUrl: './clientes.component.css',
})
export class ClientesComponent implements OnInit {
  private readonly clientesService = inject(ClientesService);

  public readonly pestanaActiva = signal('Directorio de Clientes');
  public readonly registroGuardado = signal(false);
  public readonly clientes = signal<Cliente[]>([]);
  public readonly historialClientes = signal<HistorialCliente[]>([]);

  public ngOnInit(): void {
    this.cargarDatosClientes();
  }

  /**
   * Carga el directorio de clientes y su historial desde el servicio.
   */
  public cargarDatosClientes(): void {
    this.clientesService.obtenerClientes().subscribe({
      next: (listaClientes) => this.clientes.set(listaClientes),
      error: (errorConsulta) => console.error(errorConsulta),
    });

    this.clientesService.obtenerHistorialClientes().subscribe({
      next: (listaHistorial) => this.historialClientes.set(listaHistorial),
      error: (errorConsulta) => console.error(errorConsulta),
    });
  }

  /**
   * Cambia la pestana visible en el modulo de clientes.
   * @param nuevaPestana Nombre de la pestana seleccionada.
   */
  public cambiarPestana(nuevaPestana: string): void {
    this.pestanaActiva.set(nuevaPestana);
    this.registroGuardado.set(false);
  }

  /**
   * Confirma el guardado del formulario de cliente.
   */
  public registrarCliente(): void {
    this.registroGuardado.set(true);
  }
}
