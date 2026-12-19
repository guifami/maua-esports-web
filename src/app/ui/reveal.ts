import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';

/** Fades the element in the first time it appears on the screen. */
@Directive({ selector: '[appReveal]', host: { class: 'reveal' } })
export class Reveal implements OnInit, OnDestroy {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      this.element.classList.add('revealed');
      this.observer.disconnect();
    }
  });

  ngOnInit(): void {
    this.observer.observe(this.element);
  }

  ngOnDestroy(): void {
    this.observer.disconnect();
  }
}
