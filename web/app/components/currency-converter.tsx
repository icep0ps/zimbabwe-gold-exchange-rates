import { useState } from "react";
import { compareCurrencies, displayCode, getCurrency } from "~/lib/currencies";
import type { Rate } from "~/lib/types";
import { CurrencyFlag } from "./currency-flag";

interface CurrencyConverterProps {
  initialCurrency: string;
  rates: Rate[];
}

type Side = "foreign" | "zig";

const fieldClass =
  "flex items-center border bg-background focus-within:border-primary";
const inputClass =
  "w-full min-w-0 bg-transparent px-3 py-3 text-right text-lg font-semibold tabular-nums outline-none";

export default function CurrencyConverter({
  initialCurrency,
  rates,
}: CurrencyConverterProps) {
  const [currency, setCurrency] = useState(initialCurrency);
  // Only what was typed is stored; the other side is always derived from it.
  const [entry, setEntry] = useState<{ side: Side; value: string }>({
    side: "foreign",
    value: "1",
  });

  const rate = rates.find((r) => r.currency === currency) ?? rates[0];
  if (!rate) return null;
  const zigPerUnit = Number(rate.mid_rate_zwg);

  const valueOf = (side: Side) => {
    if (entry.side === side) return entry.value;
    const amount = parseFloat(entry.value);
    if (Number.isNaN(amount) || !zigPerUnit) return "";
    const result = side === "zig" ? amount * zigPerUnit : amount / zigPerUnit;
    return result.toFixed(2);
  };

  const sorted = [...rates].sort((a, b) =>
    compareCurrencies(a.currency, b.currency)
  );

  return (
    <section className="space-y-3 border bg-card/40 p-4">
      <div className="space-y-1">
        <h3 className="font-semibold text-primary">Exchange Rate Calculator</h3>
        <p className="text-sm text-muted-foreground">
          Convert any supported currency into ZiG (Zimbabwe Gold), or ZiG back
          again.
        </p>
      </div>

      <div className="space-y-1">
        <label
          htmlFor="foreign-amount-input"
          className="text-xs text-muted-foreground"
        >
          {getCurrency(rate.currency).name}
        </label>
        <div className={fieldClass}>
          <span className="flex items-center gap-2 border-r pl-3">
            <CurrencyFlag code={rate.currency} />
            <select
              aria-label="Currency to convert"
              value={rate.currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="cursor-pointer bg-transparent py-3 pr-2 font-medium outline-none"
            >
              {sorted.map(({ currency: code }) => (
                <option key={code} value={code} className="bg-background">
                  {displayCode(code)}
                </option>
              ))}
            </select>
          </span>
          <input
            id="foreign-amount-input"
            inputMode="decimal"
            value={valueOf("foreign")}
            onChange={(e) =>
              setEntry({ side: "foreign", value: e.target.value })
            }
            className={inputClass}
          />
        </div>
      </div>

      <div className="space-y-1">
        <label
          htmlFor="zig-amount-input"
          className="text-xs text-muted-foreground"
        >
          Zimbabwe Gold
        </label>
        <div className={fieldClass}>
          <span className="flex items-center gap-2 border-r px-3 py-3 font-medium">
            <CurrencyFlag code="ZWG" />
            ZiG
          </span>
          <input
            id="zig-amount-input"
            inputMode="decimal"
            value={valueOf("zig")}
            onChange={(e) => setEntry({ side: "zig", value: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        1 {displayCode(rate.currency)} = {zigPerUnit.toFixed(4)} ZiG
      </p>
    </section>
  );
}
