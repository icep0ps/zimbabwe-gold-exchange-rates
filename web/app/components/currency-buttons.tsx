import { CurrencyFlag } from "./currency-flag";
import { useQueryState } from "nuqs";
import { cn } from "~/lib/utils";
import { Button } from "./ui/button";

interface CurrencyButtonsProps {
  currencies: { name: string }[];
}

export default function CurrencyButtons({ currencies }: CurrencyButtonsProps) {
  const [selectedCurrency, setSelectedCurrency] = useQueryState(
    "targetCurrency",
    {
      defaultValue: "USD",
      shallow: false,
    }
  );

  const handleCurrencySelect = (currency: { name: string }) => {
    setSelectedCurrency(currency.name);
  };

  return (
    <>
      {currencies.map((curr) => (
        <Button
          key={curr.name}
          onClick={() => handleCurrencySelect(curr)}
          className={cn(
            "flex h-auto w-full min-w-0 flex-col items-center gap-1.5 px-0 py-2 text-xs",
            selectedCurrency === curr.name
              ? "bg-primary text-primary-foreground border border-primary-dark"
              : "bg-card text-secondary-foreground hover:bg-secondary/80 border"
          )}
        >
          <CurrencyFlag code={curr.name} />
          {curr.name}
        </Button>
      ))}
    </>
  );
}
