import { Component, signal } from '@angular/core';
import { provideRouter, RouterModule, RouterOutlet, withDebugTracing } from '@angular/router';
import { routes } from './app.routes';
import { Login } from './login/login';
import { CookieService } from 'ngx-cookie-service';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('careMonitor');
}


