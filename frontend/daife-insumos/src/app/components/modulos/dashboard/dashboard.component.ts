import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  ActividadReciente,
  ResumenModulo,
} from '../../../models/dashboard.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  public readonly tarjetasResumen: ResumenModulo[] = [
    {
      tituloTarjeta: 'Ventas del mes',
      valorIndicador: '$286,400',
      detalleIndicador: '89 ordenes registradas',
      rutaDestino: '/ventas',
      textoEnlace: 'Ir a ventas',
    },
    {
      tituloTarjeta: 'Insumos en catalogo',
      valorIndicador: '148',
      detalleIndicador: 'Hilos, botones, cierres y mas',
      rutaDestino: '/productos',
      textoEnlace: 'Ver catalogo',
    },
    {
      tituloTarjeta: 'Stock bajo',
      valorIndicador: '2',
      detalleIndicador: 'Requieren reposicion pronta',
      rutaDestino: '/inventario',
      textoEnlace: 'Revisar inventario',
    },
    {
      tituloTarjeta: 'Compras activas',
      valorIndicador: '$535,500',
      detalleIndicador: '2 ordenes con proveedores',
      rutaDestino: '/compras',
      textoEnlace: 'Ver compras',
    },
  ];

  public readonly movimientosRecientes: ActividadReciente[] = [
    {
      folioMovimiento: 'VNT-2024-089',
      moduloOrigen: 'Ventas',
      descripcionMovimiento: 'Ana Garcia · Hilo Poliester #40',
      montoMovimiento: '$12,500',
      estadoMovimiento: 'Completado',
    },
    {
      folioMovimiento: 'CMP-2024-042',
      moduloOrigen: 'Compras',
      descripcionMovimiento: 'Botoneria del Centro · Botones 15mm',
      montoMovimiento: '$195,500',
      estadoMovimiento: 'Pendiente',
    },
    {
      folioMovimiento: 'PRD-004',
      moduloOrigen: 'Inventario',
      descripcionMovimiento: 'Elastico 2cm Negro (5 / min. 12)',
      montoMovimiento: '5 und.',
      estadoMovimiento: 'Stock Bajo',
    },
  ];
}
