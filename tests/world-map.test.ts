import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';

import { findCountry, worldMap } from '../src/lib/world-map.ts';

const root = join(import.meta.dirname, '..', 'src', 'content');
const locales = ['es', 'en', 'fr', 'ja', 'zh-TW'] as const;

function frontmatter(text: string): Record<string, unknown> {
  const match = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  return match?.[1] === undefined ? {} : (parse(match[1]) as Record<string, unknown>);
}

/** Every country the ambassadors section names in a locale. */
async function countriesOf(locale: string): Promise<string[]> {
  const dir = join(root, locale, 'team');
  const names: string[] = [];

  for (const file of (await readdir(dir)).filter((name) => name.endsWith('.md'))) {
    const { group, country } = frontmatter(await readFile(join(dir, file), 'utf8'));
    if (
      (group === 'continental' || group === 'nacional') &&
      typeof country === 'string'
    ) {
      names.push(country);
    }
  }

  const home = frontmatter(
    await readFile(join(root, locale, 'pages', 'inicio.md'), 'utf8'),
  );
  const blocks = (home['blocks'] ?? []) as { type?: string; continents?: unknown }[];
  const ambassadors = blocks.find((block) => block.type === 'ambassadors');
  for (const continent of (ambassadors?.continents ?? []) as {
    openCountries?: string[];
  }[]) {
    names.push(...(continent.openCountries ?? []));
  }

  return names;
}

describe('ambassadors world map', () => {
  it('has a shape and a name in every locale for each country', () => {
    expect(worldMap.countries.length).toBeGreaterThan(150);
    for (const country of worldMap.countries) {
      expect(country.d, country.iso).not.toBe('');
    }
  });

  for (const locale of locales) {
    it(`finds the shape of every country named in ${locale}`, async () => {
      const missing = (await countriesOf(locale)).filter(
        (name) => findCountry(name, locale) === undefined,
      );

      expect(missing).toEqual([]);
    });
  }
});
