import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faFacebookF, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';

@Component({
  selector: 'app-footer',
  imports: [FaIconComponent],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly authors = [
    { name: 'Débora Witkowski', url: 'https://github.com/DebWit' },
    { name: 'Guilherme Ruiz', url: 'https://github.com/guifami' },
    { name: 'Leonardo Cazotto', url: 'https://github.com/LCStuber' },
    { name: 'Lucas Machado', url: 'https://github.com/LucasP33' },
    { name: 'Rafael Ruiz', url: 'https://github.com/rafaelruizsilva' },
  ];
  protected readonly networks = [
    { name: 'Facebook', icon: faFacebookF, url: 'https://pt-br.facebook.com/MauaeSports/' },
    { name: 'Instagram', icon: faInstagram, url: 'https://www.instagram.com/esportsmaua/' },
    { name: 'LinkedIn', icon: faLinkedinIn, url: 'https://www.linkedin.com/company/mauaesports/' },
  ];
}
