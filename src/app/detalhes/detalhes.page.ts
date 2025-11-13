import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FilmesService, Filme } from '../services/filmes.services';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detalhes',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [IonicModule, CommonModule],
  templateUrl: './detalhes.page.html'
})
export class DetalhesPage implements OnInit {
  filme?: Filme;
  favoritoLabel = 'Adicionar aos Favoritos';
  id = 0;

  constructor(
    private route: ActivatedRoute,
    private filmesService: FilmesService
  ) {}

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id') || '0';
    this.id = Number(idParam);

    this.filmesService.getFilmePorId(this.id).subscribe({
      next: f => {
        this.filme = f;
        this.updateLabel();
      },
      error: e => console.error('Erro ao carregar filme:', e)
    });
  }

  toggleFavorito() {
    if (!this.filme) return;

    if (this.filmesService.isFavorito(this.filme.id)) {
      this.filmesService.removeFavorito(this.filme.id);
    } else {
      this.filmesService.addFavorito(this.filme);
    }

    this.updateLabel();
  }

  updateLabel() {
    if (!this.filme) return;
    this.favoritoLabel = this.filmesService.isFavorito(this.filme.id)
      ? 'Remover dos Favoritos'
      : 'Adicionar aos Favoritos';
  }
}


