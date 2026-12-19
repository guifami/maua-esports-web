import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Footer } from '../../ui/footer';
import { Reveal } from '../../ui/reveal';

@Component({
  selector: 'app-home',
  imports: [Footer, Reveal, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
