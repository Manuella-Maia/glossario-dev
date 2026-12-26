import { campoBusca } from '../components/campoBusca';
import { cardTermo } from '../components/cardTermo';
import { termosDe } from '../services/dados';
import type { Categoria } from '../types';
import { filtrar } from '../utils/busca';
import { escapar } from '../utils/html';

export function mostrarCategoria(app: HTMLElement, categoria: Categoria) {
  const termos = termosDe(categoria.id);

  app.innerHTML = `
    <div class="pagina-grupo entrar" style="--cor: ${categoria.cor}">
      <a href="#/" class="link-dark"><i class="bi bi-arrow-left"></i> Voltar aos grupos</a>
      <h1 class="fw-bold my-4"><i class="bi ${categoria.icone}"></i> ${escapar(categoria.nome)}</h1>
      ${campoBusca('Buscar um termo neste grupo')}
      <div id="lista"></div>
    </div>`;

  const campo = document.querySelector('#busca') as HTMLInputElement;
  const lista = document.querySelector('#lista') as HTMLElement;

  function atualizar() {
    let html = '';

    for (const item of filtrar(termos, campo.value)) {
      html += cardTermo(item, termos.indexOf(item) + 1);
    }

    lista.innerHTML = html || '<p class="mt-4">Nenhum termo encontrado. Tente outra palavra.</p>';
  }

  campo.addEventListener('input', atualizar);
  atualizar();
}