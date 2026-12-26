import { campoBusca } from '../components/campoBusca';
import { cardCategoria } from '../components/cardCategoria';
import { categorias, termosDe } from '../services/dados';
import { filtrar, normalizar } from '../utils/busca';

export function mostrarHome(app: HTMLElement) {
  let total = 0;
  for (const categoria of categorias) {
    total += termosDe(categoria.id).length;
  }

  app.innerHTML = `
    <div class="entrar">
      <section class="destaque">
        <span class="selo">Guia para estudantes de TI</span>
        <h1 class="my-3">Glossário Técnico por Grupos de Estudo</h1>
        <p class="suave fs-5 mb-4">${total} termos em ${categorias.length} grupos, com analogias e exemplos de código.</p>
        ${campoBusca('Buscar grupo ou conceito (ex: Docker, SQL)')}
        <p id="status" class="suave mono mt-2" aria-live="polite"></p>
      </section>
      <div id="lista" class="grade"></div>
    </div>`;

  const campo = document.querySelector('#busca') as HTMLInputElement;
  const lista = document.querySelector('#lista') as HTMLElement;
  const status = document.querySelector('#status') as HTMLElement;

  function atualizar() {
    const busca = normalizar(campo.value.trim());
    let html = '';
    let quantidade = 0;

    for (let i = 0; i < categorias.length; i++) {
      const categoria = categorias[i];
      const termos = termosDe(categoria.id);
      const encontrados = filtrar(termos, campo.value);
      const texto = normalizar(categoria.nome + ' ' + categoria.conceitos.join(' '));

      if (texto.includes(busca) || encontrados.length > 0) {
        let conceitos = categoria.conceitos;

        // durante a busca, mostra os termos encontrados
        if (busca && encontrados.length > 0) {
          conceitos = [];
          for (const item of encontrados) {
            conceitos.push(item.termo);
          }
        }

        const numero = String(i + 1).padStart(2, '0');
        html += cardCategoria(categoria, numero, termos.length, conceitos);
        quantidade++;
      }
    }

    lista.innerHTML = html || '<p>Nada encontrado. Tente outra palavra.</p>';
    status.textContent = `Grupos encontrados: ${quantidade}`;
  }

  campo.addEventListener('input', atualizar);
  atualizar();
}