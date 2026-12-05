import { en } from "./en";
import { de } from "./de";
import { fr } from "./fr";
import { es } from "./es";
import { it } from "./it";
import { nl } from "./nl";
import { pt } from "./pt";
import { pl } from "./pl";
import { sv } from "./sv";
import { da } from "./da";
import { nb } from "./nb";
import { fi } from "./fi";
import { cs } from "./cs";
import { ru } from "./ru";
import { uk } from "./uk";
import { ja } from "./ja";
import { zh_Hans } from "./zh-Hans";
import { zh_Hant } from "./zh-Hant";
import type { Translation } from "./en";

export type { TranslationKey } from "./en";

/** All bundled languages, keyed by Home Assistant language code. */
export const TRANSLATIONS: Record<string, Translation> = {
  "en": en,
  "de": de,
  "fr": fr,
  "es": es,
  "it": it,
  "nl": nl,
  "pt": pt,
  "pl": pl,
  "sv": sv,
  "da": da,
  "nb": nb,
  "fi": fi,
  "cs": cs,
  "ru": ru,
  "uk": uk,
  "ja": ja,
  "zh-Hans": zh_Hans,
  "zh-Hant": zh_Hant,
};
