import { Component, signal } from '@angular/core';
import { ParticipacionProveedor } from '../../../models/reporte.model';

@Component({
  selector: 'app-reportes',
  standalone: true,
  templateUrl: './reportes.component.html',
  styleUrl: './reportes.component.css',
})
export class ReportesComponent {
  public readonly pestanaActiva = signal('Ventas');

  public readonly participacionProveedores: ParticipacionProveedor[] = [
    { nombreProveedor: 'Hilos y Herrajes Bogota', porcentajeParticipacion: 52, montoTotal: '$340,000' },
    { nombreProveedor: 'Botoneria del Centro', porcentajeParticipacion: 30, montoTotal: '$195,500' },
    { nombreProveedor: 'Elasticos y Sesgos DAIFE', porcentajeParticipacion: 18, montoTotal: '$117,000' },
  ];

  /**
   * Cambia la pestana visible en el modulo de reportes.
   * @param nuevaPestana Nombre de la pestana seleccionada.
   */
  public cambiarPestana(nuevaPestana: string): void {
    this.pestanaActiva.set(nuevaPestana);
  }
}
