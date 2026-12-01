import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const home = readFileSync(new URL('../pages/pagina-inicial.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('../css/style.css', import.meta.url), 'utf8');

test('card de ações rápidas não reutiliza a classe global de botão primário', () => {
  assert.match(home, /class="ops-card quick-actions-card"/);
  assert.doesNotMatch(home, /class="ops-card primary-action"/);
});

test('card de ações rápidas preserva superfície e contraste dos temas', () => {
  assert.match(css, /\.quick-actions-card \{[\s\S]*?background: var\(--work-card\) !important;/);
  assert.match(css, /\.quick-actions-card \.quick-actions button \{/);
});

test('rolagem desktop fica no conteúdo e mantém o menu lateral visível', () => {
  assert.match(css, /body\.has-sidebar \{[\s\S]*?height: 100dvh !important;[\s\S]*?overflow: hidden !important;/);
  assert.match(css, /body\.has-sidebar #app-content \{[\s\S]*?height: calc\(100dvh - 82px\) !important;[\s\S]*?overflow-y: auto !important;/);
});
