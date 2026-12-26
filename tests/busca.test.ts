import { expect, test } from 'vitest';
import { filtrar } from '../src/utils/busca';

const termos = [{ id: 'variavel', termo: 'Variável', definicao: 'Guarda um valor.' }];

test('busca ignora acentos e maiúsculas', function () {
  expect(filtrar(termos, 'VARIAVEL').length).toBe(1);
});

test('não retorna termo que não existe', function () {
  expect(filtrar(termos, 'docker').length).toBe(0);
});