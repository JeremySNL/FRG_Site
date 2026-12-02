/**
 * Build `src/lib/world-map.json`, the country shapes of the ambassadors map.
 *
 * The source is the Natural Earth "Admin 0 - Countries" layer (public domain,
 * https://www.naturalearthdata.com). It is not kept in the repository: unzip
 * the "quick start" package somewhere and point the script at the folder that
 * holds `ne_50m_admin_0_countries.shp` and its `.dbf`:
 *
 *   node scripts/build-world-map.mts --dir <folder>
 *
 * Every country is projected with the Equal Earth projection, simplified and
 * written as one SVG path. The names in the five locales come from
 * `scripts/lib/countries.json` (keyed by the Spanish name), so the map can be
 * matched with the `country` of the team documents whatever the locale.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT = join(root, 'src', 'lib', 'world-map.json');

/** Width of the map in SVG units; the height follows from the projection. */
const WIDTH = 1000;
/** Douglas-Peucker tolerance, in SVG units. */
const TOLERANCE = 0.8;
/** A country narrower than this (SVG units) also gets a marker dot. */
const SMALL = 9;
/** Antarctica only takes space away from the countries that matter. */
const SKIP = new Set(['ATA']);

type Point = [number, number];

// ── Equal Earth projection (Šavrič, Patterson & Jenny, 2018) ────────────────
const A1 = 1.340264;
const A2 = -0.081106;
const A3 = 0.000893;
const A4 = 0.003796;
const M = Math.sqrt(3) / 2;

function project(lon: number, lat: number): Point {
  const lambda = (lon * Math.PI) / 180;
  const phi = (lat * Math.PI) / 180;
  const theta = Math.asin(M * Math.sin(phi));
  const t2 = theta * theta;
  const t6 = t2 * t2 * t2;
  const x =
    (2 * Math.sqrt(3) * lambda * Math.cos(theta)) /
    (3 * (9 * A4 * t6 * t2 + 7 * A3 * t6 + 3 * A2 * t2 + A1));
  const y = theta * (A1 + A2 * t2 + t6 * (A3 + A4 * t2));
  return [x, -y];
}

// ── Shapefile and dbf readers (only what the polygon layer needs) ───────────
function readShapes(file: string): Point[][][] {
  const buffer = readFileSync(file);
  const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  const shapes: Point[][][] = [];
  let offset = 100;

  while (offset < buffer.length) {
    const length = view.getInt32(offset + 4, false) * 2;
    const start = offset + 8;
    const type = view.getInt32(start, true);
    const rings: Point[][] = [];

    if (type === 5) {
      const parts = view.getInt32(start + 36, true);
      const points = view.getInt32(start + 40, true);
      const partsAt = start + 44;
      const pointsAt = partsAt + parts * 4;
      for (let p = 0; p < parts; p += 1) {
        const from = view.getInt32(partsAt + p * 4, true);
        const to = p + 1 < parts ? view.getInt32(partsAt + (p + 1) * 4, true) : points;
        const ring: Point[] = [];
        for (let i = from; i < to; i += 1) {
          ring.push([
            view.getFloat64(pointsAt + i * 16, true),
            view.getFloat64(pointsAt + i * 16 + 8, true),
          ]);
        }
        rings.push(ring);
      }
    }

    shapes.push(rings);
    offset = start + length;
  }

  return shapes;
}

function readRecords(file: string): Record<string, string>[] {
  const buffer = readFileSync(file);
  const count = buffer.readUInt32LE(4);
  const headerLength = buffer.readUInt16LE(8);
  const recordLength = buffer.readUInt16LE(10);
  const fields: { name: string; length: number }[] = [];

  for (let at = 32; buffer[at] !== 0x0d; at += 32) {
    fields.push({
      name: buffer.toString('latin1', at, at + 11).replace(/\0.*$/, ''),
      length: buffer[at + 16] ?? 0,
    });
  }

  const records: Record<string, string>[] = [];
  for (let i = 0; i < count; i += 1) {
    let at = headerLength + i * recordLength + 1;
    const record: Record<string, string> = {};
    for (const field of fields) {
      record[field.name] = buffer
        .toString('utf8', at, at + field.length)
        .replace(/\0/g, '')
        .trim();
      at += field.length;
    }
    records.push(record);
  }

  return records;
}

// ── Geometry helpers ─────────────────────────────────────────────────────────
function distanceToSegment(p: Point, a: Point, b: Point): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared === 0) return Math.hypot(p[0] - a[0], p[1] - a[1]);
  const t = Math.max(
    0,
    Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / lengthSquared),
  );
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
}

function simplify(points: Point[], tolerance: number): Point[] {
  const first = points[0];
  const last = points[points.length - 1];
  if (!first || !last || points.length < 3) return points;

  let worst = 0;
  let index = 0;
  for (let i = 1; i < points.length - 1; i += 1) {
    const point = points[i];
    if (!point) continue;
    const distance = distanceToSegment(point, first, last);
    if (distance > worst) {
      worst = distance;
      index = i;
    }
  }

  if (worst <= tolerance) return [first, last];
  const left = simplify(points.slice(0, index + 1), tolerance);
  const right = simplify(points.slice(index), tolerance);
  return [...left.slice(0, -1), ...right];
}

const round = (n: number): string => String(Math.round(n * 10) / 10);

interface Country {
  iso: string;
  es: string;
  names: Record<string, string>;
  d: string;
  marker?: [number, number];
}

function main(): void {
  const dirFlag = process.argv.indexOf('--dir');
  const dir = dirFlag > -1 ? process.argv[dirFlag + 1] : undefined;
  if (!dir) {
    console.error(
      'Usage: node scripts/build-world-map.mts --dir <folder with the 50m shapefile>',
    );
    process.exit(1);
  }

  const shapes = readShapes(join(dir, 'ne_50m_admin_0_countries.shp'));
  const records = readRecords(join(dir, 'ne_50m_admin_0_countries.dbf'));
  const names = JSON.parse(
    readFileSync(join(root, 'scripts', 'lib', 'countries.json'), 'utf8'),
  ) as Record<string, Record<string, string>>;

  // Project everything once to learn the extent, then scale to WIDTH.
  const projected = shapes.map((rings) =>
    rings.map((ring) => ring.map(([lon, lat]) => project(lon, lat))),
  );
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  projected.forEach((rings, index) => {
    if (SKIP.has(records[index]?.['ADM0_A3'] ?? '')) return;
    for (const ring of rings) {
      for (const [x, y] of ring) {
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
      }
    }
  });
  const scale = WIDTH / (maxX - minX);
  const height = Math.round((maxY - minY) * scale);

  const countries: Country[] = [];
  const unnamed: string[] = [];

  projected.forEach((rings, index) => {
    const record = records[index];
    if (!record || SKIP.has(record['ADM0_A3'] ?? '')) return;

    const es = record['NAME_ES'] || record['NAME'] || '';
    const iso = record['ADM0_A3'] ?? '';
    const localized = names[es];
    if (!localized) unnamed.push(es);

    let d = '';
    let area = 0;
    let best: { size: number; box: [number, number, number, number] } | undefined;

    for (const ring of rings) {
      const scaled = ring.map(([x, y]): Point => [
        (x - minX) * scale,
        (y - minY) * scale,
      ]);
      const xs = scaled.map((p) => p[0]);
      const ys = scaled.map((p) => p[1]);
      const box: [number, number, number, number] = [
        Math.min(...xs),
        Math.min(...ys),
        Math.max(...xs),
        Math.max(...ys),
      ];
      const size = (box[2] - box[0]) * (box[3] - box[1]);
      area += size;
      if (!best || size > best.size) best = { size, box };

      const points = simplify(scaled, TOLERANCE);
      if (points.length < 4 && size > 2) continue;
      d += `M${points.map(([x, y]) => `${round(x)} ${round(y)}`).join('L')}Z`;
    }

    if (!d || !best) return;

    const entry: Country = {
      iso,
      es,
      names: { es, ...(localized ?? {}) },
      d,
    };
    if (best.box[2] - best.box[0] < SMALL && area < SMALL * SMALL) {
      entry.marker = [
        Math.round(((best.box[0] + best.box[2]) / 2) * 10) / 10,
        Math.round(((best.box[1] + best.box[3]) / 2) * 10) / 10,
      ];
    }
    countries.push(entry);
  });

  countries.sort((a, b) => a.iso.localeCompare(b.iso));
  writeFileSync(
    OUTPUT,
    `${JSON.stringify({ width: WIDTH, height, countries })}\n`,
    'utf8',
  );

  const kb = Math.round(readFileSync(OUTPUT).length / 1024);
  console.log(
    `${countries.length} countries, ${WIDTH}x${height}, ${kb} KB -> ${OUTPUT}`,
  );
  if (unnamed.length > 0) {
    console.log(`No translations in countries.json for: ${unnamed.join(', ')}`);
  }
}

main();
