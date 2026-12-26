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