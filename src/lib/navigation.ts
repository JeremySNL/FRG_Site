/**
 * The main navigation menu.
 *
 * The menu tree was migrated from the WordPress menu "menu 1" (id 6). The
 * `nav`, `navLabel` and `navParent` fields of a page decide where it shows up,
 * so the menu can be reshaped by editing frontmatter only.
 */
import { defaultLocale, localePath, type Locale } from '../i18n/locales.ts';
import { getPages, getPrograms, type PageEntry } from './content.ts';

export interface NavItem {
  label: string;
  href: string;
  /** Child items, rendered as a dropdown on desktop. */
  children: NavItem[];
}

/** The page whose submenu and footer list hold the programs. */
export const programsSlug = 'programas-y-proyectos';

/** The slug of the donation page, linked from the header button. */
export const donateSlug = 'donar';

function toItem(page: PageEntry, locale: Locale): NavItem {
  return {
    label: page.data.navLabel ?? page.data.title,
    href: localePath(locale, page.data.slug),
    children: [],
  };
}

/**
 * A link to each program's detail page, in the Spanish order. A program with no
 * translation yet keeps its Spanish title, like the page it leads to.
 */
export async function programLinks(locale: Locale): Promise<NavItem[]> {
  const [source, translated] = await Promise.all([
    getPrograms(defaultLocale),
    getPrograms(locale),
  ]);
  const titles = new Map(translated.map((p) => [p.data.slug, p.data.title]));

  return source.map(({ data }) => ({
    label: titles.get(data.slug) ?? data.title,
    href: localePath(locale, `${programsSlug}/${data.slug}`),
    children: [],
  }));
}

/**
 * Build the navigation tree for a locale.
 *
 * Top-level pages come first (ordered by `order`), then their children
 * (matched through `navParent`). The programs are listed under their index page.
 */
export async function buildNavigation(locale: Locale): Promise<NavItem[]> {
  const pages = await getPages(locale);
  const visible = pages.filter((page) => page.data.nav);

  const childrenByParent = new Map<string, NavItem[]>();

  for (const page of visible) {
    const parent = page.data.navParent;
    if (!parent) continue;

    const siblings = childrenByParent.get(parent) ?? [];
    siblings.push(toItem(page, locale));
    childrenByParent.set(parent, siblings);
  }

  childrenByParent.set(programsSlug, [
    ...(await programLinks(locale)),
    ...(childrenByParent.get(programsSlug) ?? []),
  ]);

  const items: NavItem[] = [];

  for (const page of visible) {
    if (page.data.navParent) continue;

    items.push({
      ...toItem(page, locale),
      children: childrenByParent.get(page.data.slug) ?? [],
    });
  }

  return items;
}

/** The URL of the "Donar" button in the header. */
export function donatePath(locale: Locale): string {
  return localePath(locale, donateSlug);
}
