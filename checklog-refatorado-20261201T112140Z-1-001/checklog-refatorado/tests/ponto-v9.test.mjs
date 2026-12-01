import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');

test('chavePontoFirebaseSegura não depende de movimentoParaChave', () => {
  const start = app.indexOf('function chavePontoFirebaseSegura');
  const end = app.indexOf('async function validarRegistroPontoDoDiaSemQuery', start);
  const bloco = app.slice(start, end);
  assert.doesNotMatch(bloco, /movimentoParaChave/);
  assert.match(bloco, /normalize\('NFKD'\)/);
  assert.match(bloco, /replace\(\/\[\^a-z0-9\]\+\/g, '_'\)/);
});
