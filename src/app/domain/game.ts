export interface Player {
  readonly name: string;
  readonly icon: string;
}

export interface Game {
  readonly slug: string;
  readonly title: string;
  readonly icon: { readonly image: string; readonly color: string };
  readonly background: string;
  readonly character: {
    readonly image: string;
    readonly width: number;
    readonly flipped: boolean;
  };
  /** Text with nothing but `<b>` as markup. */
  readonly intro: string;
  /** Text with nothing but `<b>` as markup. */
  readonly summary: string;
  readonly teamTitle: string;
  readonly players: readonly Player[];
}
