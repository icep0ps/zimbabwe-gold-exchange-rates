import {
  AF,
  AR,
  AU,
  BR,
  BW,
  CA,
  CH,
  CN,
  CY,
  DE,
  DK,
  EG,
  ES,
  ET,
  EU,
  FR,
  GB,
  HK,
  IN,
  IT,
  JP,
  KE,
  LS,
  MU,
  MW,
  MY,
  MZ,
  NO,
  NZ,
  RU,
  SE,
  SZ,
  TH,
  TZ,
  US,
  ZA,
  ZM,
  ZW,
} from "country-flag-icons/react/3x2";
import { displayCode, getCurrency } from "~/lib/currencies";

// Named imports keep the other ~230 flags out of the bundle. SVGs are used
// rather than emoji because Windows does not render flag emoji.
const FLAGS = {
  AF,
  AR,
  AU,
  BR,
  BW,
  CA,
  CH,
  CN,
  CY,
  DE,
  DK,
  EG,
  ES,
  ET,
  EU,
  FR,
  GB,
  HK,
  IN,
  IT,
  JP,
  KE,
  LS,
  MU,
  MW,
  MY,
  MZ,
  NO,
  NZ,
  RU,
  SE,
  SZ,
  TH,
  TZ,
  US,
  ZA,
  ZM,
  ZW,
};

/** Decorative: always render it next to the currency code or name. */
export function CurrencyFlag({ code }: { code: string }) {
  const flag = getCurrency(code).flag;
  const Flag = flag ? FLAGS[flag as keyof typeof FLAGS] : undefined;

  return (
    <span
      aria-hidden
      className="inline-flex h-4 w-6 shrink-0 items-center justify-center overflow-hidden bg-muted text-[9px] font-medium leading-none text-muted-foreground ring-1 ring-white/10 [&>svg]:size-full!"
    >
      {Flag ? <Flag /> : code === "XAU" ? "Au" : displayCode(code)}
    </span>
  );
}
