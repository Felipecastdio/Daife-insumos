import { Component, OnInit, inject, signal } from '@angular/core';
import { RolSistema, Usuario } from '../../../models/usuario.model';
import { UsuariosService } from '../../../services/usuarios.service';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.css',
})
export class UsuariosComponent implements OnInit {
  private readonly usuariosService = inject(UsuariosService);

  public readonly pestanaActiva = signal('Registro de Usuarios');
  public readonly registroGuardado = signal(false);
  public readonly usuarios = signal<Usuario[]>([]);
  public readonly roles = signal<RolSistema[]>([]);

  public readonly listaPermisos: string[] = [
    'Ver ventas',
    'Crear ventas',
    'Editar productos',
    'Ver reportes',
    'Gestionar usuarios',
    'Configurar sistema',
  ];

  public ngOnInit(): void {
    this.cargarUsuariosYRoles();
  }

  /**
   * Consulta los usuarios y roles del sistema desde UsuariosService.
   */
  public cargarUsuariosYRoles(): void {
    this.usuariosService.obtenerUsuarios().subscribe({
      next: (listaUsuarios) => this.usuarios.set(listaUsuarios),
      error: (errorConsulta) => console.error(errorConsulta),
    });

    this.usuariosService.obtenerRoles().subscribe({
      next: (listaRoles) => this.roles.set(listaRoles),
      error: (errorConsulta) => console.error(errorConsulta),
    });
  }

  /**
   * Cambia la pestana visible en la administracion de usuarios.
   * @param nuevaPestana Nombre de la pestana seleccionada.
   */
  public cambiarPestana(nuevaPestana: string): void {
    this.pestanaActiva.set(nuevaPestana);
    this.registroGuardado.set(false);
  }

  /**
   * Confirma el almacenamiento del usuario o permisos configurados.
   */
  public guardarCambiosUsuario(): void {
    this.registroGuardado.set(true);
  }
}
