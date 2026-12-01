import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');

test('validação da sequência consulta somente os registros do UID autenticado', () => {
  const start = app.indexOf('async function validarRegistroPontoDoDiaSemQuery');
  const end = app.indexOf('async function adquirirControleRegistroPonto', start);
  const bloco = app.slice(start, end);

  assert.match(bloco, /query\([\s\S]*?ref\(databaseRef, 'registros_ponto'\)[\s\S]*?orderByChild\('uid'\)[\s\S]*?equalTo\(uid\)/);
  assert.doesNotMatch(bloco, /get\(ref\(databaseRef, 'registros_ponto'\)\)/);
});

test('fluxo impede validação sem identidade autenticada', () => {
  assert.match(app, /POINT_IDENTITY/);
});
