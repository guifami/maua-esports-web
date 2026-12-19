import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { GAMES } from '../../domain/games';

/** Bar with every game, on top of the statistics or of the chosen game. */
@Component({
  selector: 'app-games',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <nav aria-label="Jogos">
      @for (game of games; track game.slug) {
        <a
          routerLinkActive="active"
          ariaCurrentWhenActive="page"
          [routerLink]="['/games', game.slug]"
          [attr.aria-label]="game.title"
          [title]="game.title"
          [style.background-color]="game.icon.color"
        >
          <img [src]="'images/icons/' + game.icon.image + '.webp'" alt="" />
        </a>
      }
    </nav>
    <router-outlet />
  `,
  styleUrl: './games.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Games {
  protected readonly games = GAMES;
}
