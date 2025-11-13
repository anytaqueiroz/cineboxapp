import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { FilmesService, Filme } from '../services/filmes.services';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [CommonModule, IonicModule],
  templateUrl: './home.page.html'
})
export class HomePage implements OnInit {
  destaques: Filme[] = [];
  favoritos: Filme[] = [];

  constructor(private router: Router, public filmesService: FilmesService) {}

  ngOnInit() {
    this.carregarDestaques();
    this.carregarFavoritos();
  }

  carregarDestaques() {
    this.filmesService.getFilmes().subscribe(filmes => {
      this.destaques = filmes.slice(0, 10);
    });
  }

  carregarFavoritos() {
    this.favoritos = this.filmesService.getFavoritos();
  }

  verDetalhes(id: number) {
    this.router.navigateByUrl('/detalhes/' + id);
  }

  toggleFavorito(filme: Filme, event?: Event) {
    if (event) event.stopPropagation();
    if (this.filmesService.isFavorito(filme.id)) this.filmesService.removeFavorito(filme.id);
    else this.filmesService.addFavorito(filme);
    this.carregarFavoritos();
  }

  go(path: string) {
    this.router.navigateByUrl(path);
  }
}


