import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { GAMES } from '../../domain/games';
import { Footer } from '../../ui/footer';

/** Page of one game. The same page serves all of them. */
@Component({
  selector: 'app-game',
  imports: [Footer],
  templateUrl: './game.html',
  styleUrl: './game.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GamePage {
  /** Comes from the address. */
  readonly slug = input.required<string>();
  protected readonly game = computed(() => GAMES.find((game) => game.slug === this.slug()));
}
