import { expect, test } from 'vitest';
import { categorias, termosDe } from '../src/services/dados';

test('termos têm campos preenchidos e ids sem repetição', function () {
  for (const categoria of categorias) {
    const ids: string[] = [];

    for (const item of termosDe(categoria.id)) {
      expect(item.termo).not.toBe('');
      expect(item.definicao).not.toBe('');
      expect(ids).not.toContain(item.id);
      ids.push(item.id);
    }
  }
});