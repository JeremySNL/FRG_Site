/**
 * The country shapes of the ambassadors map.
 *
 * `world-map.json` is generated from Natural Earth by
 * `scripts/build-world-map.mts`. Every country carries its name in the five
 * locales, so a team document can be matched with its shape whatever the
 * language it is written in.
 */
import data from './world-map.json';

export interface MapCountry {
  iso: string;
  names: Record<string, string>;
  /** One SVG path, in the `width` x `height` box of the map. */
  d: string;
  /** Centre of a country too small to be seen; the map draws a dot there. */
  marker?: [number, number];
}

export interface WorldMap {
  width: number;
  height: number;
  countries: MapCountry[];
}

/** What a country shows on the map. */
export type MapState = 'continental' | 'national' | 'open';

export const worldMap: WorldMap = data as WorldMap;

/**
 * Spellings the team documents use that differ from the ones of the map.
 * The key is the name in the document, the value the Spanish name of the map.
 */
const ALIASES: Record<string, string> = {
  'Guinea Conakri': 'Guinea',
  'Guinea-Conakry': 'Guinea',
  'Guinée-Conakry': 'Guinea',
  Fiji: 'Fiyi',
};

const normalize = (name: string): string =>
  name.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/** The shape of a country, from its name in the given locale (or in Spanish). */
export function findCountry(name: string, locale: string): MapCountry | undefined {
  const wanted = normalize(ALIASES[name] ?? name);

  return worldMap.countries.find((country) =>
    [country.names[locale], country.names['es']].some(
      (candidate) => candidate !== undefined && normalize(candidate) === wanted,
    ),
  );
}
