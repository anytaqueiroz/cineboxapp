import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { Filme } from '../services/filmes.services';

@Directive({
  selector: '[appFilmeFiltrado]'
})
export class FilmeFiltradoDirective {
  private filmes: Filme[] = [];
  private notaMinima = 0;

  @Input()
  set appFilmeFiltrado(value: { filmes: Filme[]; notaMinima: number }) {
    if (!value) return;
    this.filmes = value.filmes || [];
    this.notaMinima = value.notaMinima || 0;
    this.atualizarView();
  }

  constructor(private templateRef: TemplateRef<any>, private vcr: ViewContainerRef) {}

  private atualizarView() {
    this.vcr.clear();
    const filtrados = this.filmes.filter(f => f.nota >= this.notaMinima);
    filtrados.forEach(filme => {
      this.vcr.createEmbeddedView(this.templateRef, { $implicit: filme });
    });
  }
}

