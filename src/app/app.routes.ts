import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: 'home', title: 'Mauá Esports', component: Home },
  {
    path: 'about',
    title: 'Sobre | Mauá Esports',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
  },
  {
    path: 'games',
    title: 'Jogos | Mauá Esports',
    loadComponent: () => import('./pages/games/games').then((m) => m.Games),
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/statistics/statistics').then((m) => m.Statistics),
      },
      {
        path: ':slug',
        loadComponent: () => import('./pages/game/game').then((m) => m.GamePage),
      },
    ],
  },
  {
    path: 'login',
    title: 'Login | Mauá Esports',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    title: 'Cadastro | Mauá Esports',
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
  },
  {
    path: 'subscription',
    title: 'Inscrição | Mauá Esports',
    loadComponent: () => import('./pages/subscription/subscription').then((m) => m.Subscription),
  },
  { path: '**', redirectTo: 'home' },
];
