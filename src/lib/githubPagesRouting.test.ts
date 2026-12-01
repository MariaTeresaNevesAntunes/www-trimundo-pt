import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

function scriptFrom(file: string) {
  const html = readFileSync(file, 'utf8');
  const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  if (!script) throw new Error(`Missing routing script in ${file}`);
  return script;
}

const redirectScript = scriptFrom('public/404.html');
const restoreScript = scriptFrom('index.html');

function recover(route: string) {
  const original = new URL(route, 'https://trimundo.pt');
  let redirect = '';
  runInNewContext(redirectScript, {
    window: { location: {
      pathname: original.pathname, search: original.search, hash: original.hash,
      replace: (value: string) => { redirect = value; },
    } },
  });
  const landing = new URL(redirect, original.origin);
  let restored = '';
  runInNewContext(restoreScript, {
    window: {
      location: { search: landing.search },
      history: { replaceState: (_state: unknown, _title: string, value: string) => { restored = value; } },
    },
  });
  return { redirect, restored };
}

describe('GitHub Pages SPA recovery', () => {
  it.each(['/angulos-notaveis', '/geometria', '/geometria/triangulos'])('restores direct access to %s', (route) => {
    expect(recover(route)).toEqual({ redirect: '/?__trimundo_spa=' + encodeURIComponent(route), restored: route });
  });

  it('preserves query parameters and fragments exactly', () => {
    const route = '/geometria/triangulos?tema=internos&texto=a%26b&literal=~and~#quiz';
    expect(recover(route).restored).toBe(route);
  });

  it.each(['?tema=geometria', '?__trimundo_spa=%ZZ', '?__trimundo_spa=%2F%2Fevil.example'])('leaves ordinary, malformed or external URLs untouched: %s', (search) => {
    let changed = false;
    runInNewContext(restoreScript, {
      window: { location: { search }, history: { replaceState: () => { changed = true; } } },
    });
    expect(changed).toBe(false);
  });

  it('does not redirect the root again if GitHub serves an error there', () => {
    let changed = false;
    runInNewContext(redirectScript, {
      window: { location: { pathname: '/', search: '', hash: '', replace: () => { changed = true; } } },
    });
    expect(changed).toBe(false);
  });
});