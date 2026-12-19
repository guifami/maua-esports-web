import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from './ui/nav';

@Component({
  selector: 'app-root',
  imports: [Nav, RouterOutlet],
  template: `
    <app-nav />
    <main><router-outlet /></main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
