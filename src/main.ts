import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './styles/main.css';
import { mostrarCategoria } from './pages/categoria';
import { mostrarHome } from './pages/home';
import { mostrarSobre } from './pages/sobre';
import { categorias } from './services/dados';

const app = document.querySelector('#app') as HTMLElement;

function navegar() {
  window.scrollTo(0, 0);
  
  // marca as páginas que não são a inicial
  const paginaInicial = location.hash === '' || location.hash === '#/';
  document.body.classList.toggle('interna', !paginaInicial);

  if (location.hash === '#/sobre') {
    mostrarSobre(app);
    return;
  }

  for (const categoria of categorias) {
    if (location.hash === '#/' + categoria.id) {
      mostrarCategoria(app, categoria);
      return;
    }
  }

  mostrarHome(app);
}

window.addEventListener('hashchange', navegar);
navegar();

const zoom = document.querySelector('#zoom') as HTMLDialogElement;
const zoomImg = document.querySelector('#zoom-img') as HTMLImageElement;

document.addEventListener('click', function (evento) {
  const alvo = evento.target as HTMLElement;
  const botao = alvo.closest('.ampliar');

  if (botao) {
    const imagem = botao.querySelector('img') as HTMLImageElement;
    zoomImg.src = imagem.src;
    zoomImg.alt = imagem.alt;
    zoom.showModal();
  } else if (alvo === zoom) {
    zoom.close(); // clique fora da imagem
  }
});