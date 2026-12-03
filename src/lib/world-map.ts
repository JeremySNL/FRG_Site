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

type Point = [number, number];

/** The rings of a country path (it only holds M, L and Z commands). */
function rings(d: string): Point[][] {
  return d
    .split('M')
    .filter(Boolean)
    .map((ring) =>
      ring
        .replace('Z', '')
        .split('L')
        .map((pair) => pair.split(' ').map(Number) as Point),
    );
}

const ringCache = new Map<string, Point[][]>();
function ringsOf(country: MapCountry): Point[][] {
  let cached = ringCache.get(country.iso);
  if (!cached) {
    cached = rings(country.d);
    ringCache.set(country.iso, cached);
  }
  return cached;
}

function area(ring: Point[]): number {
  let sum = 0;
  ring.forEach(([x, y], index) => {
    const [nx, ny] = ring[(index + 1) % ring.length] as Point;
    sum += x * ny - nx * y;
  });
  return sum / 2;
}

/** The centre of the largest piece of a country, which is where its arc ends. */
export function countryCentre(country: MapCountry): Point {
  if (country.marker) return country.marker;
  const biggest = ringsOf(country).reduce((best, ring) =>
    Math.abs(area(ring)) > Math.abs(area(best)) ? ring : best,
  );
  const xs = biggest.map(([x]) => x);
  const ys = biggest.map(([, y]) => y);
  return [
    (Math.min(...xs) + Math.max(...xs)) / 2,
    (Math.min(...ys) + Math.max(...ys)) / 2,
  ];
}
