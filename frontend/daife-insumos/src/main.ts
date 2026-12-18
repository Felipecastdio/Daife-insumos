import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig).catch((errorBootstrap) =>
  console.error('Error al iniciar DAIFE Insumos:', errorBootstrap)
);
