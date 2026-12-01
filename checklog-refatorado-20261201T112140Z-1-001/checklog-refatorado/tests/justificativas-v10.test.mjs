import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const rules = readFileSync(new URL('../database.rules.json', import.meta.url), 'utf8');
const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');

function blocoJustificativas() {
  const start = rules.indexOf('"justificativas"');
  assert.ok(start >= 0, 'bloco justificativas deve existir');
  return rules.slice(start);
}

test('V10 permite criação de justificativa pelo próprio UID vinculado à matrícula', () => {
  const bloco = blocoJustificativas();
  assert.match(bloco, /newData\.child\('uid'\)\.val\(\) == auth\.uid/);
  assert.match(bloco, /root\.child\('funcionarios'\)\.child\(newData\.child\('matricula'\)\.val\(\)\)\.child\('uid'\)\.val\(\)/);
});

test('V10 não exige igualdade textual de nome email setor cargo e turno para criar solicitação', () => {
  const bloco = blocoJustificativas();
  const writeLine = bloco.split('\n').find(l => l.includes('".write"')) || '';
  for (const campo of ['nome','email','setor','cargo','turno']) {
    assert.doesNotMatch(writeLine, new RegExp(`newData\\.child\\('${campo}'\\)\\.val\\(\\) == root`));
  }
});

test('V10 mantém validação de estrutura e status da justificativa', () => {
  const bloco = blocoJustificativas();
  assert.match(bloco, /newData\.hasChildren\(\['uid', 'email', 'nome', 'matricula'/);
  assert.match(bloco, /newData\.child\('status'\)\.val\(\) == 'Pendente'/);
});

test('V10 mostra diagnóstico útil para permission denied no formulário', () => {
  assert.match(app, /Permissão negada pelo Firebase/);
  assert.match(app, /regras V10 foram publicadas/);
});
