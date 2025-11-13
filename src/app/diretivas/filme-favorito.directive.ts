import { Directive, Input, TemplateRef, ViewContainerRef, OnChanges, SimpleChanges } from '@angular/core';
import { Filme } from '../services/filmes.services';

interface FilmeFavoritoContext {
  $implicit: Filme;
}

@Directive({
  selector: '[appFilmeFavorito]'
})
export class FilmeFavoritoDirective implements OnChanges {
  @Input('appFilmeFavorito') filme!: Filme;

  constructor(private template: TemplateRef<FilmeFavoritoContext>, private vcr: ViewContainerRef) {}

  ngOnChanges(changes: SimpleChanges) {
    this.vcr.clear();
    if (!this.filme) return;
    this.vcr.createEmbeddedView(this.template, { $implicit: this.filme });
  }
}
