export interface CurrencyInfo {
  name: string;
  /** ISO 3166 country code used for the flag; omitted when no single flag applies. */
  flag?: string;
  /** Replaced by the euro; RBZ still lists them, but nobody trades them. */
  legacy?: boolean;
}

/** Every code published by the RBZ, spelled exactly as it appears in the data. */
const CURRENCIES: Record<string, CurrencyInfo> = {
  AFN: { name: "Afghan Afghani", flag: "AF" },
  ARS: { name: "Argentine Peso", flag: "AR" },
  AUD: { name: "Australian Dollar", flag: "AU" },
  BRL: { name: "Brazilian Real", flag: "BR" },
  BWP: { name: "Botswana Pula", flag: "BW" },
  CAD: { name: "Canadian Dollar", flag: "CA" },
  CHF: { name: "Swiss Franc", flag: "CH" },
  CNY: { name: "Chinese Yuan", flag: "CN" },
  CYP: { name: "Cypriot Pound", flag: "CY", legacy: true },
  DEM: { name: "German Mark", flag: "DE", legacy: true },
  DKK: { name: "Danish Krone", flag: "DK" },
  EGP: { name: "Egyptian Pound", flag: "EG" },
  ESP: { name: "Spanish Peseta", flag: "ES", legacy: true },
  ETB: { name: "Ethiopian Birr", flag: "ET" },
  EUR: { name: "Euro", flag: "EU" },
  FRF: { name: "French Franc", flag: "FR", legacy: true },
  GBP: { name: "British Pound", flag: "GB" },
  HKD: { name: "Hong Kong Dollar", flag: "HK" },
  INR: { name: "Indian Rupee", flag: "IN" },
  ITL: { name: "Italian Lira", flag: "IT", legacy: true },
  JPY: { name: "Japanese Yen", flag: "JP" },
  KES: { name: "Kenyan Shilling", flag: "KE" },
  LSL: { name: "Lesotho Loti", flag: "LS" },
  MUR: { name: "Mauritian Rupee", flag: "MU" },
  MWK: { name: "Malawian Kwacha", flag: "MW" },
  MYR: { name: "Malaysian Ringgit", flag: "MY" },
  "MZN/MET": { name: "Mozambican Metical", flag: "MZ" },
  NOK: { name: "Norwegian Krone", flag: "NO" },
  NZD: { name: "New Zealand Dollar", flag: "NZ" },
  RUB: { name: "Russian Ruble", flag: "RU" },
  SDR: { name: "IMF Special Drawing Rights" },
  SEK: { name: "Swedish Krona", flag: "SE" },
  SZL: { name: "Swazi Lilangeni", flag: "SZ" },
  THB: { name: "Thai Baht", flag: "TH" },
  TZS: { name: "Tanzanian Shilling", flag: "TZ" },
  USD: { name: "US Dollar", flag: "US" },
  XAF: { name: "Central African CFA Franc" },
  XAU: { name: "Gold (troy ounce)" },
  ZAR: { name: "South African Rand", flag: "ZA" },
  ZWG: { name: "Zimbabwe Gold", flag: "ZW" },
  "ZMW/ZMK": { name: "Zambian Kwacha", flag: "ZM" },
};

/** What most Zimbabweans check first: hard currencies, then the neighbours. */
export const POPULAR_CURRENCIES = ["USD", "ZAR", "GBP", "EUR", "BWP", "CNY"];

export function getCurrency(code: string): CurrencyInfo {
  return CURRENCIES[code] ?? { name: code };
}

/** "ZMW/ZMK" → "ZMW": the current ISO code is listed first. */
export function displayCode(code: string): string {
  return code.split("/")[0];
}

/** Popular currencies first, then alphabetical, with legacy currencies last. */
export function compareCurrencies(a: string, b: string): number {
  const rank = (code: string) => {
    const popular = POPULAR_CURRENCIES.indexOf(code);
    if (popular !== -1) return popular;
    return getCurrency(code).legacy ? 1000 : 100;
  };
  return rank(a) - rank(b) || a.localeCompare(b);
}
