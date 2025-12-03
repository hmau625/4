import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuService } from '../menu';

@Component({
  selector: 'app-barra-navegacion',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './barra-navegacion.html',
  styleUrls: ['./barra-navegacion.scss']
})
export class BarraNavegacion {
  titulo: string = '';
  opciones: { nombre: string; ruta: string }[] = [];
  opcionSeleccionada: string = '';

  constructor(private menu: MenuService) {}

  ngOnInit() {

    this.menu.titulo$.subscribe(t => this.titulo = t);

    this.menu.opciones$.subscribe(ops => this.opciones = ops);
  }

  seleccionar(op: { nombre: string; ruta: string }) {
    this.opcionSeleccionada = op.nombre;
  }
}