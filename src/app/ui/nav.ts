import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faBars, faRightFromBracket, faXmark } from '@fortawesome/free-solid-svg-icons';
import { Session } from '../state/session';

@Component({
  selector: 'app-nav',
  imports: [FaIconComponent, RouterLink, RouterLinkActive],
  templateUrl: './nav.html',
  styleUrl: './nav.scss',
  host: { '[class.scrolled]': 'scrolled()', '(document:scroll)': 'follow()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Nav {
  protected readonly session = inject(Session);
  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly icons = { open: faBars, close: faXmark, signOut: faRightFromBracket };
  protected readonly links = [
    { path: '/home', label: 'Home' },
    { path: '/about', label: 'Sobre' },
    { path: '/games', label: 'Jogos' },
    { path: '/subscription', label: 'Inscrição' },
  ];

  protected follow(): void {
    this.scrolled.set(document.documentElement.scrollTop > 0);
  }
}
