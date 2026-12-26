import { expect, test } from 'vitest';
import { escapar } from '../src/utils/html';

test('transforma tags HTML em texto', function () {
  expect(escapar('<script>')).toBe('&lt;script&gt;');
});