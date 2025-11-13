import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { FilmesService, Filme } from '../services/filmes.services';
import { FilmeFiltradoDirective } from '../diretivas/filme-filtrado.directive';

@Component({
  selector: 'app-filmes',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CommonModule,
    IonicModule,
    FormsModule,
    FilmeFiltradoDirective
  ],
  templateUrl: './filmes.page.html'
})
export class FilmesPage implements OnInit {
  categorias: { nome: string; filmes: Filme[]; filmesFiltrados: Filme[]; pagina: number; carregando?: boolean }[] = [];
  carregando = false;
  termoBusca = '';
  notaMinima = 0;

  constructor(public filmesService: FilmesService, private router: Router) {}

  ngOnInit() { this.inicializarCategorias(); }

  voltarPagina() { this.router.navigate(['../']); }

  inicializarCategorias() {
    const generos = [
      { id: 28, nome: '💥 Ação' },
      { id: 35, nome: '😂 Comédia' },
      { id: 18, nome: '🎭 Drama' },
      { id: 12, nome: '🏝️ Aventura' },
      { id: 10749, nome: '💘 Romance' },
      { id: 27, nome: '👻 Terror' },
      { id: 878, nome: '🚀 Ficção Científica' }
    ];
    this.categorias = generos.map(g => ({ nome: g.nome, filmes: [], filmesFiltrados: [], pagina: 1 }));
    this.categorias.forEach(cat => this.carregarMais(cat));
  }

  carregarMais(categoria: any) {
    if (categoria.carregando) return;
    categoria.carregando = true;
    this.filmesService.getFilmes(categoria.pagina).subscribe(filmes => {
      const generoId = this.mapearGeneroId(categoria.nome);
      const novos = filmes.filter(f => f.genre_ids?.includes(generoId));
      categoria.filmes = categoria.filmes.concat(novos);
      categoria.filmesFiltrados = [...categoria.filmes];
      categoria.pagina++;
      categoria.carregando = false;
    });
  }

  filtrarFilmes() {
    const termo = this.termoBusca.toLowerCase().trim();
    this.categorias.forEach(cat => {
      cat.filmesFiltrados = cat.filmes.filter(f => f.titulo.toLowerCase().includes(termo));
    });
  }

  verificarScroll(categoria: any, el: HTMLElement) {
    const fim = el.scrollLeft + el.clientWidth >= el.scrollWidth - 200;
    if (fim) this.carregarMais(categoria);
  }

  scroll(categoria: any, direcao: 'esquerda' | 'direita') {
    const index = this.categorias.indexOf(categoria);
    const container = document.querySelectorAll('.carrossel')[index] as HTMLElement;
    if (!container) return;
    const largura = container.clientWidth;
    container.scrollBy({ left: direcao === 'direita' ? largura : -largura, behavior: 'smooth' });
    if (direcao === 'direita') this.verificarScroll(categoria, container);
  }

  mapearGeneroId(nome: string): number {
    const mapa: Record<string, number> = {
      '💥 Ação': 28, '😂 Comédia': 35, '🎭 Drama': 18,
      '🏝️ Aventura': 12, '💘 Romance': 10749, '👻 Terror': 27, '🚀 Ficção Científica': 878
    };
    return mapa[nome] || 0;
  }

  verDetalhes(id: number) { this.router.navigateByUrl('/detalhes/' + id); }

  toggleFavorito(filme: Filme, event: Event) {
    event.stopPropagation();
    if (this.filmesService.isFavorito(filme.id)) this.filmesService.removeFavorito(filme.id);
    else this.filmesService.addFavorito(filme);
  }
}
