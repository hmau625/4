import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuService } from '../menu';

@Component({
  selector: 'app-barra-interracion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './barra-interracion.html',
  styleUrls: ['./barra-interracion.scss']
})
export class BarraInterracion {
  menuActual: string = 'A';

  constructor(private menu: MenuService) {}

  activarMenuA() {
    this.menuActual = 'A';
    this.menu.actualizarMenu('Home', [
      { nombre: 'Sena presentación', ruta: '/sena-presentacion' },
      { nombre: 'Ficha 3066474', ruta: '/ficha-3066474' },
      { nombre: 'Ficha 3333333', ruta: '/ficha-3333333' },
      { nombre: 'Cuarta opción', ruta: '/cuarta-opcion' }
    ]);
  }

  activarMenuB() {
    this.menuActual = 'B';
    this.menu.actualizarMenu('Ficha 3066474', [
      { nombre: 'Ficha 3066474', ruta: '/ficha-3066474' },
      { nombre: 'Ficha 3333333', ruta: '/ficha-3333333' },
      { nombre: 'Cuarta opción', ruta: '/cuarta-opcion' }
    ]);
  }

  activarMenuC() {
    this.menuActual = 'C';
    this.menu.actualizarMenu('Ficha 3333333', [
      { nombre: 'Ficha 3333333', ruta: '/ficha-3333333' },
      { nombre: 'Cuarta opción', ruta: '/cuarta-opcion' },
      { nombre: 'Sena presentación', ruta: '/sena-presentacion' }
    ]);
  }
}