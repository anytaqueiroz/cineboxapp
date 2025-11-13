import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Filme {
  id: number;
  titulo: string;
  imagem: string;
  sinopse: string;
  nota: number;
  genero?: string; // ← campo opcional
  elenco?: string; // ← campo opcional
  genre_ids?: number[]; // ← usado em outras telas para filtros
}

@Injectable({
  providedIn: 'root'
})
export class FilmesService {
  private apiKey = 'ec6954bf89920ddc9517de2b630ed24b';
  private baseUrl = 'https://api.themoviedb.org/3';
  private favoritosKey = 'filmes_favoritos';

  constructor(private http: HttpClient) {}

  // 🔹 Filmes populares (para a home)
  getFilmes(page: number = 1): Observable<Filme[]> {
    return this.http
      .get<any>(`${this.baseUrl}/movie/popular?api_key=${this.apiKey}&language=pt-BR&page=${page}`)
      .pipe(
        map(res =>
          res.results.map((f: any) => ({
            id: f.id,
            titulo: f.title,
            genre_ids: f.genre_ids,
            imagem: `https://image.tmdb.org/t/p/w500${f.poster_path}`,
            nota: f.vote_average,
            sinopse: f.overview
          }))
        )
      );
  }

  // 🔹 Detalhes do filme (inclui gênero e elenco)
  getFilmePorId(id: number): Observable<Filme> {
    return this.http
      .get<any>(`${this.baseUrl}/movie/${id}?api_key=${this.apiKey}&language=pt-BR&append_to_response=credits`)
      .pipe(
        map(f => ({
          id: f.id,
          titulo: f.title,
          imagem: `https://image.tmdb.org/t/p/w500${f.poster_path}`,
          nota: f.vote_average,
          sinopse: f.overview,
          genero: f.genres?.map((g: any) => g.name).join(', ') || 'Desconhecido',
          elenco: f.credits?.cast?.slice(0, 5).map((a: any) => a.name).join(', ') || 'Elenco não disponível'
        }))
      );
  }

  // ❤️ Favoritos (armazenamento local)
  getFavoritos(): Filme[] {
    return JSON.parse(localStorage.getItem(this.favoritosKey) || '[]');
  }

  isFavorito(id: number): boolean {
    return this.getFavoritos().some(f => f.id === id);
  }

  addFavorito(filme: Filme) {
    const favs = this.getFavoritos();
    if (!this.isFavorito(filme.id)) {
      favs.push(filme);
      localStorage.setItem(this.favoritosKey, JSON.stringify(favs));
    }
  }

  removeFavorito(id: number) {
    const favs = this.getFavoritos().filter(f => f.id !== id);
    localStorage.setItem(this.favoritosKey, JSON.stringify(favs));
  }
}
