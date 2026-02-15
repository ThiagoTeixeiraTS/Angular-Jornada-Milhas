import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http'; // Importe isso
// ... outros imports

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(), // Adicione aqui
    // ... outros providers
  ]
};