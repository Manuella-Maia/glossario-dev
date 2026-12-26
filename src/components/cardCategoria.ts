import type { Categoria } from '../types';
import { escapar } from '../utils/html';

export function cardCategoria(categoria: Categoria, numero: string, total: number, conceitos: string[]): string {
  let chips = '';

  for (const nome of conceitos.slice(0, 5)) {
    chips += `<span class="chip">${escapar(nome)}</span>`;
  }

  return `
    <a class="grupo" style="--cor: ${categoria.cor}" href="#/${categoria.id}">
      <div class="d-flex justify-content-between align-items-center mb-3 mono">
        <span><span class="numero">${numero}</span> Grupo ${numero}</span>
        <span class="contador">${total} ${total === 1 ? 'termo' : 'termos'}</span>
      </div>
      <h2 class="h5 fw-bold"><i class="bi ${categoria.icone}"></i> ${escapar(categoria.nome)}</h2>
      <p class="suave">${escapar(categoria.descricao)}</p>
      <div class="d-flex flex-wrap gap-2 mb-3">${chips}</div>
      <span class="explorar">Explorar grupo <i class="bi bi-arrow-right"></i></span>
    </a>`;
}