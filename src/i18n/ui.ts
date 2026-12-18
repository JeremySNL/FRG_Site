/**
 * Interface strings for the site chrome (navigation, buttons, form labels,
 * accessibility text, …).
 *
 * Spanish is the source language and is always complete. The other locales
 * live in `src/i18n/<locale>.json` and are filled in by
 * `scripts/translate.mts`; anything still missing falls back to the Spanish
 * string, so a partially translated locale is never broken.
 */
import type { Locale } from './locales.ts';
import { defaultLocale } from './locales.ts';

import es from './es.json';
import en from './en.json';
import fr from './fr.json';
import ja from './ja.json';
import zhTW from './zh-TW.json';

export interface UiStrings {
  skipToContent: string;
  openMenu: string;
  closeMenu: string;
  /** Accessible name of the chevron button that opens a submenu. */
  openSubmenu: string;
  mainMenu: string;
  language: string;
  donate: string;
  /** Short statement of purpose under the footer logo. */
  mission: string;
  /** Footer heading of the group of pages about the foundation. */
  footerFoundation: string;
  /** Footer heading of the group of ways to take part (donate, volunteer, contact). */
  footerGetInvolved: string;
  contact: string;
  /** Consent line under the forms; `{link}` is replaced by the `privacyLink` anchor. */
  privacyNotice: string;
  /** Text of the link to the privacy policy. */
  privacyLink: string;
  /** Heading of the impact/figures block on the home page. */
  statsTitle: string;
  /** Subtitle of the impact/figures block on the home page. */
  statsSubtitle: string;
  /** Badge over the featured general ambassador card. */
  ambassadorGeneralRole: string;
  /** Subheading above the country/area ambassador grid. */
  ambassadorAreaHeading: string;
  /** Introduction of the featured general ambassador; `{continent}` becomes the continent name. */
  ambassadorSeeTeam: string;
  /** Shown in place of the continental card while that seat has no ambassador. */
  ambassadorGeneralOpen: string;
  /** Label of the row that lists the countries with no ambassador yet. */
  /** Accessible name of a vacancy chip; `{country}` becomes the country name. */
  /** Closing call to action of the vacancy row. */
  ambassadorVacancyCtaGeneric: string;
  /** Accessible name of the world map of the ambassadors. */
  ambassadorMapLabel: string;
  /** Legend of the world map: country with an ambassador. */
  ambassadorMapAmbassador: string;
  /** Legend of the world map: the headquarters of the Foundation. */
  ambassadorMapHq: string;
  /** Legend of the world map: country whose seat is still open. */
  ambassadorMapOpen: string;
  /** Row of a continent: how many country ambassadors it has; `{count}` is the number. */
  ambassadorCountryCount: string;
  /** Card of a department: how many people lead it; `{count}` is the number. */
  departmentPeople: string;
  /** Badges of the volunteering / donation panels of the split call to action. */
  splitCtaVolunteer: string;
  splitCtaDonate: string;
  /** Contact page: contact details card. */
  contactInfoTitle: string;
  contactWriteUs: string;
  contactEmailLabel: string;
  contactPhoneLabel: string;
  contactAddressLabel: string;
  newsletterTitle: string;
  newsletterText: string;
  newsletterPlaceholder: string;
  newsletterSubmit: string;
  newsletterSuccess: string;
  newsletterError: string;
  copyright: string;
  readMore: string;
  viewProgram: string;
  /** Program detail page: back link, related news, support block, other programs. */
  programsBack: string;
  programRelatedNews: string;
  programCtaTitle: string;
  programCtaText: string;
  programVolunteer: string;
  programOthers: string;
  latestPosts: string;
  allPosts: string;
  relatedPosts: string;
  categories: string;
  /** Label of the "no category filter" chip of the news archive. */
  allCategories: string;
  tags: string;
  share: string;
  publishedOn: string;
  notFoundTitle: string;
  notFoundText: string;
  backHome: string;
  /** Shown when an archive has no posts yet. */
  noPosts: string;
  /** Shown on the team page while the team members are not published yet. */
  teamEmpty: string;
  /** Placeholder and accessible name of the team search box. */
  teamSearchLabel: string;
  /** Shown when the team search matches nobody. */
  teamNoResults: string;
  /** Accessible name of the shortcuts to the sections of the team page. */
  teamSectionsNav: string;
  /** Label of the collapsible biography on a team card. */
  teamReadBio: string;
  teamGroupPresidencia: string;
  teamGroupDireccion: string;
  teamGroupDireccionIntro: string;
  teamGroupContinental: string;
  teamGroupContinentalIntro: string;
  teamGroupNacional: string;
  teamGroupNacionalIntro: string;
  teamContinentAfrica: string;
  teamContinentAsia: string;
  teamContinentAmerica: string;
  teamContinentEuropa: string;
  teamContinentOceania: string;
  teamAreaPrensa: string;
  teamAreaGestion: string;
  teamAreaJuridico: string;
  teamAreaSalud: string;
  teamAreaSeguros: string;
  teamAreaRepresentaciones: string;
  teamAreaJuventud: string;
  teamAreaAgricultura: string;
  teamAreaEmprendimiento: string;
  translationPendingTitle: string;
  translationPendingText: string;
  form: {
    name: string;
    phone: string;
    email: string;
    message: string;
    optional: string;
    required: string;
    /** Note above the multi-select checkboxes. */
    multipleHint: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    rateLimited: string;
    invalidToken: string;
    /** Client-side validation: an empty required field. */
    fieldRequired: string;
    /** Client-side validation: a malformed e-mail address. */
    invalidEmail: string;
    contactTitle: string;
    contactText: string;
    donateTitle: string;
    donateText: string;
    donationType: string;
    donationTypePlaceholder: string;
    volunteerTitle: string;
    volunteerText: string;
    volunteerType: string;
    volunteerTypePlaceholder: string;
    /** Message prefilled when the reader arrives from a vacancy chip; `{country}` and `{continent}` are substituted. */
    vacancyPrefill: string;
  };
}

/** Every field of the string table, optional at every level. */
export type PartialUiStrings = {
  [Key in keyof UiStrings]?: UiStrings[Key] extends Record<string, string>
    ? Partial<UiStrings[Key]>
    : UiStrings[Key];
};

/**
 * The string tables of the site.
 *
 * `scripts/translate.mts` writes the missing locales into the JSON files of
 * `src/i18n/`.
 */
const tables: Record<Locale, PartialUiStrings> = {
  es,
  en,
  fr,
  ja,
  'zh-TW': zhTW,
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Deep-merge `overrides` on top of `base`, ignoring `undefined` values. */
function merge<T extends Record<string, unknown>>(
  base: T,
  overrides: Record<string, unknown>,
): T {
  const result: Record<string, unknown> = { ...base };

  for (const [key, value] of Object.entries(overrides)) {
    if (value === undefined) continue;
    const current = result[key];
    result[key] =
      isPlainObject(current) && isPlainObject(value)
        ? merge(current as Record<string, unknown>, value as Record<string, unknown>)
        : value;
  }

  return result as T;
}

const cache = new Map<Locale, UiStrings>();

/**
 * Fully-populated UI strings for a locale. Any string that has not been
 * translated yet falls back to the Spanish original.
 */
export function getUi(locale: Locale): UiStrings {
  const cached = cache.get(locale);
  if (cached) return cached;

  const resolved = merge(
    es as unknown as Record<string, unknown>,
    tables[locale] ?? {},
  ) as unknown as UiStrings;

  cache.set(locale, resolved);
  return resolved;
}

export { defaultLocale };
