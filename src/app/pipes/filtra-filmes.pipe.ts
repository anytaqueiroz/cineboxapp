import { Pipe, PipeTransform } from '@angular/core';
import { Filme } from '../services/filmes.services';

@Pipe({
  name: 'filtrarFilmes'
})
export class FiltrarFilmesPipe implements PipeTransform {
  transform(filmes: Filme[], termo: string): Filme[] {
    if (!filmes) return [];
    if (!termo) return filmes;
    termo = termo.toLowerCase().trim();
    return filmes.filter(f => f.titulo.toLowerCase().includes(termo));
  }
}
