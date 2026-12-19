import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Footer } from '../../ui/footer';
import { Reveal } from '../../ui/reveal';

@Component({
  selector: 'app-about',
  imports: [Footer, Reveal],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly partners = [
    { name: 'IBM', image: 'ibm' },
    { name: 'Tetra Pak', image: 'tetra' },
    { name: 'Itaú', image: 'itau' },
    { name: 'Globo', image: 'rede_globo' },
    { name: 'Ariston', image: 'ariston' },
  ];
}
