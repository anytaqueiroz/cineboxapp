import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'filmes',
    loadComponent: () => import('./services/filmes.page').then((m) => m.FilmesPage),
  },
  {
    path: 'favoritos',
    loadComponent: () => import('./favoritos/favoritos.page').then((m) => m.FavoritosPage),
  },
  {
    path: 'detalhes/:id', 
    loadComponent: () => import('./detalhes/detalhes.page').then((m) => m.DetalhesPage),
  },
  {
    path: '',
    
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
