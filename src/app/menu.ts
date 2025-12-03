import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MenuService {
  private menuTitulo = new BehaviorSubject<string>('Home');
  private menuOpciones = new BehaviorSubject<{ nombre: string; ruta: string }[]>([]);

  titulo$ = this.menuTitulo.asObservable();
  opciones$ = this.menuOpciones.asObservable();

  actualizarMenu(titulo: string, opciones: { nombre: string; ruta: string }[]) {
    this.menuTitulo.next(titulo);
    this.menuOpciones.next(opciones);
  }
}