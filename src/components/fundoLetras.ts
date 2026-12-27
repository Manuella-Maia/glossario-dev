export function fundoLetras() {
  const canvas = document.createElement('canvas');
  canvas.className = 'letras';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
  const letras = '01{}<>/#;';
  let mouseX = -999;
  let mouseY = -999;

  function desenhar() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let coluna = 0; coluna * 24 < canvas.width; coluna++) {
      for (let linha = 0; linha * 24 < canvas.height; linha++) {
        const x = coluna * 24 + 12;
        const y = linha * 24 + 12;

        // vai de 0 (longe do mouse) até 1 (em cima do mouse)
        const distancia = Math.hypot(x - mouseX, y - mouseY);
        const perto = Math.max(0, 1 - distancia / 110);

        ctx.font = `${12 + perto * 12}px monospace`;
        ctx.fillStyle = `rgba(37, 99, 235, ${0.12 + perto * 0.55})`;
        ctx.fillText(letras[(coluna * coluna * 3 + linha * 7 + coluna * linha) % letras.length], x, y);
      }
    }
  }

  window.addEventListener('pointermove', function (evento) {
    mouseX = evento.clientX;
    mouseY = evento.clientY;
    desenhar();
  });
  window.addEventListener('resize', desenhar);
  desenhar();
}