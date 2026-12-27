import type { Termo } from '../types';
import { escapar } from '../utils/html';

export function cardTermo(item: Termo, numero: number): string {
  let tags = '';

  for (const tag of item.tags || []) {
    tags += `<span class="contador mono">${escapar(tag)}</span>`;
  }

  let html = `<article class="verbete">
    <div class="d-flex flex-wrap justify-content-between gap-2 mb-3">
      <span class="numero mono">${String(numero).padStart(2, '0')}</span>
      <div class="d-flex gap-2">${tags}</div>
    </div>
    <h2>${escapar(item.termo)}</h2>`;

  if (item.resumo) {
    html += `<p class="suave mono">${escapar(item.resumo)}</p>`;
  }

  html += `<p class="fs-5">${escapar(item.definicao)}</p>`;

  if (item.analogia) {
    html += `<div class="analogia">
      <i class="bi bi-lightbulb"></i>
      <div><strong>Analogia do cotidiano</strong><p class="suave mb-0">${escapar(item.analogia)}</p></div>
    </div>`;
  }
  
  if (item.exemplo) {
    html += `<pre class="mt-3"><code>${escapar(item.exemplo)}</code></pre>`;
  }

  if (item.imagem) {
    html += `<button type="button" class="ampliar mt-3" aria-label="Ampliar imagem de ${escapar(item.termo)}">
      <img src="${escapar(item.imagem)}" alt="${escapar(item.termo)}" class="img-fluid rounded" loading="lazy">
    </button>`;
  }

  return html + '</article>';
}