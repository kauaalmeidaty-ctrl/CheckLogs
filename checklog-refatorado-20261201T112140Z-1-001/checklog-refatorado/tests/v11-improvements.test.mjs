import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
const home = readFileSync(new URL('../pages/pagina-inicial.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('../css/style.css', import.meta.url), 'utf8');

test('Chart.js usa caminho relativo correto a partir de js/app.js', () => {
  assert.match(app, /const CHART_JS_URL = '\.\.\/vendor\/chart\.umd\.min\.js'/);
});

test('perfil administrativo é identificado de forma coerente no cabeçalho', () => {
  assert.match(app, /window\.isAdmin \? 'ADMINISTRADOR' : cargo\.toUpperCase\(\)/);
});

test('novo cadastro de produto impede nomes duplicados', () => {
  assert.match(app, /Já existe um produto cadastrado com este nome/);
});

test('ícones principais usam SVG independente de fonte', () => {
  assert.match(home, /neon-stat-icon[^>]*aria-hidden="true"><svg/);
  assert.match(home, /neon-shift-icon[^>]*aria-hidden="true"><svg/);
});

test('banners têm contraste específico nos temas claro e escuro', () => {
  assert.match(css, /\[data-theme="light"\] \.cl-illustrated-banner:not\(\.neon-hero\)/);
  assert.match(css, /\[data-theme="dark"\] \.cl-illustrated-banner:not\(\.neon-hero\)/);
});
