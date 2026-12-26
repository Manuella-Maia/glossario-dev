import listaCategorias from '../../data/categorias.json';
import fundamentos from '../../data/source/fundamentos.json';
import poo from '../../data/source/poo.json';
import devWeb from '../../data/source/dev-web.json';
import backend from '../../data/source/backend.json';
import bancoDados from '../../data/source/banco-dados.json';
import linguagens from '../../data/source/linguagens.json';
import devProfissional from '../../data/source/dev-profissional.json';
import seguranca from '../../data/source/seguranca.json';
import nuvem from '../../data/source/nuvem.json';
import estruturasDados from '../../data/source/estrutura-dados.json';
import algoritmos from '../../data/source/algoritmos.json';
import redes from '../../data/source/redes.json';

import type { Categoria, Termo } from '../types';

export const categorias: Categoria[] = listaCategorias;

export function termosDe(id: string): Termo[] {
  if (id === 'fundamentos') return fundamentos;
  if (id === 'poo') return poo;
  if (id === 'dev-web') return devWeb;
  if (id === 'backend') return backend;
  if (id === 'banco-dados') return bancoDados;
  if (id === 'linguagens') return linguagens;
  if (id === 'dev-profissional') return devProfissional;
  if (id === 'seguranca') return seguranca;
  if (id === 'nuvem') return nuvem;
  if (id === 'estruturas-dados') return estruturasDados;
  if (id === 'algoritmos') return algoritmos;
  if (id === 'redes') return redes;
  return [];
}