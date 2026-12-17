import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, Router } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLinkWithHref],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('viagem-fe');

  protected rotaOrigem: string = '/show-origem'

  protected router: Router = inject(Router)

  gotoOrigem(): void {
    this.router.navigate(['/show-origem'])
  }
}
