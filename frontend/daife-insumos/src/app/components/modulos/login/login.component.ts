import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly enrutador = inject(Router);

  public readonly nombreUsuario = signal('');
  public readonly contrasenaUsuario = signal('');
  public readonly errorAutenticacion = signal(false);

  /**
   * Valida las credenciales ingresadas y redirige al sistema principal.
   */
  public iniciarSesion(): void {
    if (
      this.nombreUsuario().trim() === 'admin' &&
      this.contrasenaUsuario() === '1234'
    ) {
      this.errorAutenticacion.set(false);
      this.enrutador.navigate(['/dashboard']);
    } else {
      this.errorAutenticacion.set(true);
    }
  }
}
