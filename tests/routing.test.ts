import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { CollectionEntry } from 'astro:content';

/**
 * The route enumerator and the sitemap must always describe the site from the
 * Spanish content: the collection iteration order is not guaranteed, so once a
 * second locale is materialized by `npm run translate`, picking
 * `availableLocales()[0]` would make the Spanish URLs switch their slugs to
 * whatever locale happens to sort first.
 */

const collections = new Map<string, unknown[]>();

beforeEach(() => {
  collections.clear();
});

vi.mock('astro:content', () => ({
  getCollection: (
    name: string,
    filter?: (entry: unknown) => boolean,
  ): Promise<unknown[]> => {
    const entries = collections.get(name) ?? [];
    return Promise.resolve(filter ? entries.filter(filter) : entries);
  },
  getEntry: (): Promise<undefined> => Promise.resolve(undefined),
}));

type PageMock = Pick<CollectionEntry<'pages'>, 'data'>;

/** Build a page entry with just the fields the helpers read. */
function page(locale: string, slug: string, order: number): PageMock {
  return { data: { locale, slug, order } as PageMock['data'] };
}

describe('enumerateStaticPaths', () => {
  it('enumerates from the default locale even when it is not first', async () => {
    // `en` is inserted first to simulate the non-deterministic collection
    // order that materializing translations can produce.
    collections.set('pages', [page('en', 'about-us', 1), page('es', 'nosotros', 1)]);

    const { enumerateStaticPaths } = await import('../src/lib/routing.ts');
    const { defaultLocale } = await import('../src/i18n/locales.ts');

    const paths = await enumerateStaticPaths();
    const slugs = paths
      .map(({ params }) => params.path ?? '')
      .filter((path) => path.endsWith('nosotros') || path.endsWith('about-us'));

    expect(slugs).toContain('nosotros');
    expect(slugs).not.toContain('about-us');
    expect(defaultLocale).toBe('es');
  });
});

describe('enumerateStaticPaths for programs', () => {
  it('gives every program a detail page under /programas-y-proyectos/ in every locale', async () => {
    collections.set('pages', [page('es', 'programas-y-proyectos', 1)]);
    collections.set('programs', [
      { data: { locale: 'es', slug: 'educacion', order: 1 } },
    ]);

    const { enumerateStaticPaths } = await import('../src/lib/routing.ts');
    const paths = (await enumerateStaticPaths()).map(({ params }) => params.path);

    expect(paths).toContain('programas-y-proyectos/educacion');
    expect(paths).toContain('en/programas-y-proyectos/educacion');
    expect(paths).toContain('zh-TW/programas-y-proyectos/educacion');
  });
});

describe('availableLocales', () => {
  it('reports a locale that only has posts, not only pages', async () => {
    collections.set('pages', [page('es', 'nosotros', 1)]);
    collections.set('posts', [
      { data: { locale: 'en' } } as unknown as CollectionEntry<'posts'>,
    ]);

    const { availableLocales } = await import('../src/lib/content.ts');
    const locales = await availableLocales();

    expect(locales).toContain('en');
    expect(locales).toContain('es');
  });
});

describe('document locale fallback', () => {
  it('uses the Spanish page when a translation is missing', async () => {
    collections.set('pages', [page('es', 'politica', 1)]);

    const { getPageWithFallback } = await import('../src/lib/content.ts');
    const result = await getPageWithFallback('en', 'politica');

    expect(result.entry?.data.slug).toBe('politica');
    expect(result.contentLocale).toBe('es');
  });

  it('indexes only locales that contain each document', async () => {
    collections.set('pages', [
      page('es', 'politica', 1),
      page('es', 'nosotros', 2),
      page('en', 'nosotros', 2),
    ]);

    const { getDocumentLocaleIndex } = await import('../src/lib/content.ts');
    const index = await getDocumentLocaleIndex();

    expect(index.pages.get('politica')).toEqual(['es']);
    expect(index.pages.get('nosotros')).toEqual(['es', 'en']);
  });
});
