import { Routes } from '@angular/router';
import { SenaPresentacion } from './sena-presentacion/sena-presentacion';
import { Ficha3066474 } from './ficha-3066474/ficha-3066474';
import { Ficha3333333 } from './ficha-3333333/ficha-3333333';
import { CuartaOpcion } from './cuarta-opcion/cuarta-opcion';

export const routes: Routes = [
  { path: '', redirectTo: '/sena-presentacion', pathMatch: 'full' },
  { path: 'sena-presentacion', component: SenaPresentacion },
  { path: 'ficha-3066474', component: Ficha3066474 },
  { path: 'ficha-3333333', component: Ficha3333333 },
  { path: 'cuarta-opcion', component: CuartaOpcion }
];