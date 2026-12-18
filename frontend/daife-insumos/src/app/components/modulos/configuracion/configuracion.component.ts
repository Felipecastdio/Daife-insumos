import { Component, signal } from '@angular/core';
import { IVA_PORCENTAJE, MONEDA_DEFECTO } from '../../../config/app.constants';

@Component({
  selector: 'app-configuracion',
  standalone: true,
  templateUrl: './configuracion.component.html',
  styleUrl: './configuracion.component.css',
})
export class ConfiguracionComponent {
  public readonly configuracionGuardada = signal(false);
  public readonly porcentajeIvaDefecto = IVA_PORCENTAJE * 100;
  public readonly monedaDefecto = MONEDA_DEFECTO;

  /**
   * Confirma el almacenamiento de los parametros generales.
   */
  public guardarConfiguracion(): void {
    this.configuracionGuardada.set(true);
  }
}
