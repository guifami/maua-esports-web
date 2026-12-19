type Callback = (entries: { isIntersecting: boolean }[]) => void;

/** Stand-in for the observer that jsdom does not have. `show` puts everything on the screen. */
export class FakeIntersectionObserver {
  static readonly all = new Set<FakeIntersectionObserver>();

  static show(isIntersecting: boolean): void {
    this.all.forEach((observer) => observer.callback([{ isIntersecting }]));
  }

  constructor(private readonly callback: Callback) {}

  observe(): void {
    FakeIntersectionObserver.all.add(this);
  }

  disconnect(): void {
    FakeIntersectionObserver.all.delete(this);
  }
}
