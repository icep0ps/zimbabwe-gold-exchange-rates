import { currencies } from "country-data";
import {
  LayoutGrid,
  List as ListIcon,
  Table2,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { compareCurrencies, displayCode, getCurrency } from "~/lib/currencies";
import type { Rate } from "~/lib/types";
import { cn } from "~/lib/utils";
import { CurrencyFlag } from "./currency-flag";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const LAYOUTS = ["Cards", "List", "Table"] as const;
type Layout = (typeof LAYOUTS)[number];

const nameOf = (rate: Rate) =>
  currencies[rate.currency]?.name ?? getCurrency(rate.currency).name;
const format = (value: string) => Number(value).toFixed(4);

function Change({ rate }: { rate: Rate }) {
  const previous = Number(rate.previous_rate?.mid_rate_zwg);
  if (!previous) return null;
  const change = ((Number(rate.mid_rate_zwg) - previous) / previous) * 100;
  if (change === 0) return null;
  const Icon = change > 0 ? TrendingUp : TrendingDown;

  return (
    <span
      className={cn(
        "flex items-center gap-1 text-xs font-medium",
        change > 0 ? "text-red-600" : "text-green-600"
      )}
    >
      <Icon className="size-3" />
      {change > 0 ? "+" : ""}
      {change.toFixed(2)}%
    </span>
  );
}

function Currency({ rate }: { rate: Rate }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <CurrencyFlag code={rate.currency} />
      <div className="min-w-0">
        <div className="font-medium">{displayCode(rate.currency)}</div>
        <div className="truncate text-sm text-muted-foreground">
          {nameOf(rate)}
        </div>
      </div>
    </div>
  );
}

function Cards({ rates }: { rates: Rate[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      {rates.map((rate) => (
        <li
          key={rate.currency}
          className="flex min-w-0 flex-col gap-3 border bg-card/40 p-3 sm:p-4"
        >
          <Currency rate={rate} />
          <div className="flex flex-wrap items-baseline justify-between gap-x-2">
            <span className="text-xl font-bold tabular-nums sm:text-2xl">
              {format(rate.mid_rate_zwg)}
            </span>
            <Change rate={rate} />
          </div>
          <dl className="mt-auto space-y-0.5 border-t pt-2 text-xs tabular-nums">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Bid</dt>
              <dd>{format(rate.bid_rate_zwg)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Ask</dt>
              <dd>{format(rate.ask_rate_zwg)}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  );
}

function List({ rates }: { rates: Rate[] }) {
  return (
    <ul className="grid gap-x-10 border-t md:grid-cols-2">
      {rates.map((rate) => (
        <li
          key={rate.currency}
          className="flex items-center justify-between gap-3 border-b py-3"
        >
          <Currency rate={rate} />
          <div className="flex flex-col items-end tabular-nums">
            <span className="text-lg font-semibold">
              {format(rate.mid_rate_zwg)}
            </span>
            <Change rate={rate} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Rows({ rates }: { rates: Rate[] }) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold">Currency</TableHead>
            <TableHead className="font-semibold">Mid Rate</TableHead>
            <TableHead className="hidden font-semibold sm:table-cell">
              Bid
            </TableHead>
            <TableHead className="hidden font-semibold sm:table-cell">
              Ask
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rates.map((rate, index) => (
            <TableRow
              key={rate.currency}
              className={index % 2 === 0 ? "bg-background" : "bg-muted/25"}
            >
              <TableCell>
                <Currency rate={rate} />
              </TableCell>
              <TableCell>
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
                  <span className="font-medium">
                    {format(rate.mid_rate_zwg)}
                  </span>
                  <Change rate={rate} />
                </div>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                {format(rate.bid_rate_zwg)}
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                {format(rate.ask_rate_zwg)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

const VIEWS = { Cards, List, Table: Rows };
const ICONS = { Cards: LayoutGrid, List: ListIcon, Table: Table2 };

export default function RatesDataTable({ data }: { data: Rate[] }) {
  // Temporary switch for comparing layouts.
  const [layout, setLayout] = useState<Layout>("List");
  const sorted = [...data].sort((a, b) =>
    compareCurrencies(a.currency, b.currency)
  );
  const View = VIEWS[layout];

  return (
    <div className="space-y-5 scroll-mt-20" id="exchange-rates">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-3xl font-bold text-primary">
            All Exchange Rates
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            The latest rates published by the Reserve Bank of Zimbabwe, in ZiG
            per 1 unit of each currency.
            {data[0] &&
              ` Last updated ${new Date(data[0].created_at).toLocaleDateString(
                "en-GB"
              )}.`}
          </p>
        </div>
        <div
          className="flex gap-1 bg-muted p-1"
          role="group"
          aria-label="Layout"
        >
          {LAYOUTS.map((option) => {
            const Icon = ICONS[option];
            return (
              <button
                key={option}
                type="button"
                aria-pressed={option === layout}
                onClick={() => setLayout(option)}
                className={cn(
                  "flex cursor-pointer items-center gap-2 border px-3 py-1.5 text-sm font-medium transition-colors",
                  option === layout
                    ? "border-border bg-background text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="size-4" aria-hidden />
                {option}
              </button>
            );
          })}
        </div>
      </div>
      <View rates={sorted} />
    </div>
  );
}
