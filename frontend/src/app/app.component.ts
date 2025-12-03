import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div style="text-align: center; padding: 50px; font-family: Arial;">
      <h1>🚀 Aplicación Dockerizada</h1>
      <h2>Frontend: Angular</h2>
      <p>{{ message }}</p>
    </div>
  `
})
export class AppComponent {
  message = '¡Angular funcionando correctamente!';
}