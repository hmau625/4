import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BarraInterracion } from './barra-interracion/barra-interracion';
import { BarraNavegacion } from './barra-navegacion/barra-navegacion';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, BarraInterracion, BarraNavegacion],
  templateUrl: './app.html'
})
export class AppComponent {}