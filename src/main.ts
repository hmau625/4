import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';       // importa desde src/app/app.ts
import { appConfig } from './app/app.config';   // importa tu configuración de providers

bootstrapApplication(AppComponent, appConfig)
  .catch(err => console.error(err));
