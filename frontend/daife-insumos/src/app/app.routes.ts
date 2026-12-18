import { Routes } from '@angular/router';
import { MainComponent } from './components/estructura/main.component';
import { LoginComponent } from './components/modulos/login/login.component';
import { DashboardComponent } from './components/modulos/dashboard/dashboard.component';
import { PanelDatosComponent } from './components/modulos/panel-datos/panel-datos.component';
import { UsuariosComponent } from './components/modulos/usuarios/usuarios.component';
import { VentasComponent } from './components/modulos/ventas/ventas.component';
import { InventarioComponent } from './components/modulos/inventario/inventario.component';
import { ProductosComponent } from './components/modulos/productos/productos.component';
import { ProveedoresComponent } from './components/modulos/proveedores/proveedores.component';
import { ClientesComponent } from './components/modulos/clientes/clientes.component';
import { ReportesComponent } from './components/modulos/reportes/reportes.component';
import { ComprasComponent } from './components/modulos/compras/compras.component';
import { ConfiguracionComponent } from './components/modulos/configuracion/configuracion.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: MainComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'panel-datos', component: PanelDatosComponent },
      { path: 'usuarios', component: UsuariosComponent },
      { path: 'ventas', component: VentasComponent },
      { path: 'inventario', component: InventarioComponent },
      { path: 'productos', component: ProductosComponent },
      { path: 'proveedores', component: ProveedoresComponent },
      { path: 'clientes', component: ClientesComponent },
      { path: 'reportes', component: ReportesComponent },
      { path: 'compras', component: ComprasComponent },
      { path: 'configuracion', component: ConfiguracionComponent },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
