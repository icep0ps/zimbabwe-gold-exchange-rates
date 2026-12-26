import CurrencyButtons from "./currency-buttons";
import type { Currency } from "~/lib/types";

interface CurrencyTrendSelectorProps {
  allCurrencies: Currency[];
}

const TOP_CURRENCIES_FILTER = ["USD", "EUR", "GBP", "ZAR", "CAD"];

export default function CurrencyTrendSelector({
  allCurrencies,
}: CurrencyTrendSelectorProps) {
  const top5Currencies = allCurrencies.filter((c) =>
    TOP_CURRENCIES_FILTER.includes(c.name)
  );

  return (
    <aside className="border bg-card/40 p-4">
      <div className="mb-3 space-y-1">
        <h3 className="font-semibold text-primary">Chart Currency</h3>
        <p className="text-sm text-muted-foreground">
          Select a currency to view its exchange rate trend.
        </p>
      </div>
      <div className="grid grid-cols-5 gap-2">
        <CurrencyButtons currencies={top5Currencies} />
      </div>
    </aside>
  );
}
