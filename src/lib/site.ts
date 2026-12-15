/**
 * Global site configuration.
 *
 * Every value here was extracted from the WordPress database
 * (`wp_options`, the Elementor header template id 182 and the footer
 * template id 481) — nothing is invented.
 */
import { createMediaUrlOptions, resolveMediaUrl } from './media/media-url.ts';

const configuredMediaBaseUrl =
  import.meta.env.MEDIA_BASE_URL ?? import.meta.env.R2_PUBLIC_URL;

export const mediaUrlOptions = createMediaUrlOptions(configuredMediaBaseUrl);

export const site = {
  name: 'Fundación Rosario Gatón',
  shortName: 'FRG',
  /** `blogdescription` in WordPress. */
  tagline: 'Promoviendo derechos humanos y desarrollo sostenible para todos.',
  /** Footer blurb in the original Elementor footer template. */
  mission: 'Trabajamos por un mundo más justo, humano y sostenible.',
  url: 'https://fundacionrosariogaton.org',

  email: 'info@fundacionrosariogaton.org',
  /** The foundation's only number: it takes calls and WhatsApp messages. */
  phone: '(829) 649-3189',
  /** The same number in international format, for `tel:` links and JSON-LD. */
  phoneE164: '+18296493189',
  /** The same number, digits only (for wa.me links). */
  whatsapp: '18296493189',

  address: {
    street: 'C/ Castillo Esq. 27 de Febrero, Edificio Plaza Park, 2do. Nivel',
    city: 'San Francisco de Macorís',
    region: 'Duarte',
    country: 'República Dominicana',
  },

  social: {
    facebook: 'https://www.facebook.com/FundacionRosarioGaton',
    instagram: 'https://www.instagram.com/fundacionrosariogaton/',
  },

  /**
   * Where migrated media is served from.
   *
   * `MEDIA_BASE_URL` overrides the public R2 host for later domain changes.
   * When unset, the media custom domain is the default; WordPress is no longer
   * a fallback, because the bucket only holds the migrated keys.
   */
  mediaBaseUrl: mediaUrlOptions.baseUrl,

  /** Attachment id 201 in WordPress — the FRG logo used in header and footer. */
  logo: 'brand/logo-v2.webp',
} as const;

/** Build an absolute media URL from a path stored in content frontmatter. */
export function mediaUrl(path: string): string {
  return resolveMediaUrl(path, mediaUrlOptions);
}
