import type { Termo } from '../types';

// deixa o texto minúsculo e sem acentos
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function filtrar(termos: Termo[], busca: string): Termo[] {
  const resultado: Termo[] = [];

  for (const item of termos) {
    const texto = normalizar(item.termo + ' ' + item.definicao);
    if (texto.includes(normalizar(busca.trim()))) {
      resultado.push(item);
    }
  }

  return resultado;
}