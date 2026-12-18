import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const SRC = join(import.meta.dir, '../src');

/** Every module `entry` reaches, by its relative imports, and the packages they import. */
function graph(entry: string) {
  const seen = new Set<string>();
  const packages = new Set<string>();
  const visit = (file: string) => {
    if (seen.has(file)) return;
    seen.add(file);
    for (const [, from] of readFileSync(join(SRC, file), 'utf8').matchAll(/^(?:import|export)[^'"]*from\s+'([^']+)'/gm)) {
      if (from!.startsWith('./')) visit(from!.slice(2));
      else packages.add(from!);
    }
  };
  visit(entry);
  return packages;
}

describe('the ./svg entry', () => {
  test('reaches no framework, so React and any other app can import it without Preact', () => {
    expect([...graph('svg.ts')]).toEqual([]);
  });
});
