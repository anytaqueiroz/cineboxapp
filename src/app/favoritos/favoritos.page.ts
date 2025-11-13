import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FilmesService, Filme } from '../services/filmes.services';
import { TruncatePipe } from '../pipes/truncate.pipe';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [IonicModule, CommonModule, TruncatePipe],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Meus Favoritos</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <div *ngIf="favoritos.length === 0" class="vazio">
        <ion-text color="medium">Você ainda não adicionou filmes aos favoritos.</ion-text>
      </div>

      <div *ngIf="favoritos.length > 0" class="carrossel-wrapper">
        <div class="carrossel">
          <div class="filme-card" *ngFor="let filme of favoritos">
            <div class="img-wrapper" (click)="verDetalhes(filme.id)">
              <img [src]="filme.imagem" [alt]="filme.titulo" />
            </div>

            <div class="overlay">
              <p class="titulo">{{ filme.titulo | truncate:18 }}</p>
              <ion-button size="small" color="danger" (click)="removerFavorito(filme.id)">
                Remover
              </ion-button>
              <ion-button size="small" color="secondary" (click)="verDetalhes(filme.id)">
                Detalhes
              </ion-button>
            </div>
          </div>
        </div>
      </div>

    </ion-content>

    <style>
      ion-content { --background: #0b0b0b; color: #fff; }
      .vazio { text-align: center; margin-top: 50px; }
      .carrossel-wrapper { display: flex; overflow-x: auto; padding: 0 16px; gap: 12px; }
      .carrossel { display: flex; gap: 12px; }
      .filme-card { position: relative; flex: 0 0 auto; width: 160px; height: 240px; border-radius: 12px; overflow: hidden; cursor: pointer; transition: transform 0.3s; }
      .filme-card:hover { transform: scale(1.08); }
      .filme-card img { width: 100%; height: 100%; object-fit: cover; border-radius: 12px; }
      .overlay { position: absolute; bottom: 0; width: 100%; background: linear-gradient(to top, rgba(0,0,0,0.8), transparent); color: #fff; text-align: center; padding: 8px; display: flex; flex-direction: column; gap: 4px; }
      .titulo { font-size: 13px; margin-bottom: 4px; }
    </style>
  `
})
export class FavoritosPage implements OnInit {
  favoritos: Filme[] = [];

  constructor(private filmesService: FilmesService, private router: Router) {}

  ngOnInit() { this.carregarFavoritos(); }

  carregarFavoritos() {
    this.favoritos = this.filmesService.getFavoritos();
  }

  removerFavorito(id: number) {
    this.filmesService.removeFavorito(id);
    this.carregarFavoritos();
  }

  verDetalhes(id: number) {
    this.router.navigateByUrl('/detalhes/' + id);
  }
}

