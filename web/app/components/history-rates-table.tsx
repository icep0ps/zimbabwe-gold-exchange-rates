import { getCurrency } from "~/lib/currencies";
import { CurrencyFlag } from "~/components/currency-flag";
import type { ColumnDef } from "@tanstack/react-table";
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useState } from "react";
import { DataTable } from "~/components/data-table/data-table";
import { DataTableToolbar } from "~/components/data-table/data-table-toolbar";
import { DateSelector } from "~/components/date-selector";
import type { Rate } from "~/lib/types";
import { cn } from "~/lib/utils";
import { currencies } from "country-data";
import { TrendingDown, TrendingUp } from "lucide-react";

interface HistoryRatesDataTableProps {
  data: Rate[];
}

export function HistoryRatesDataTable({ data }: HistoryRatesDataTableProps) {
  const [columnFilters, setColumnFilters] = useState<any[]>([]);
  const [sorting, setSorting] = useState<any[]>([]);

  const calculateTrend = (current: string, previous?: string) => {
    if (!previous) return null;

    const currentVal = Number.parseFloat(current);
    const previousVal = Number.parseFloat(previous);
    const change = currentVal - previousVal;
    const percentageChange = (change / previousVal) * 100;

    return {
      change,
      percentageChange,
      isUp: change > 0,
      isDown: change < 0,
    };
  };

  const columns: ColumnDef<Rate>[] = [
    {
      accessorKey: "currency",
      header: "Currency",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <CurrencyFlag code={row.original.currency} />
          <div>
            <div className="font-medium">{row.original.currency}</div>
            <div className="text-sm text-muted-foreground">
              {currencies[row.original.currency.toString()]?.name ??
                getCurrency(row.original.currency).name}
            </div>
          </div>
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
      meta: {
        label: "Currency",
        variant: "text",
      },
    },
    // ZiG Rates Group
    {
      id: "zig_rates",
      header: () => <div className="text-center font-semibold">ZiG Rates</div>,
      columns: [
        {
          accessorKey: "mid_rate_zwg",
          header: "Mid Rate",
          cell: ({ row }) => {
            const trend = calculateTrend(
              row.original.mid_rate_zwg,
              row.original.previous_rate?.mid_rate_zwg
            );
            return (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <span className="font-medium">
                    {Number.parseFloat(row.original.mid_rate_zwg).toFixed(4)}
                  </span>
                </div>
                {trend && (trend.isUp || trend.isDown) && (
                  <div>
                    <span className="flex items-center gap-1">
                      <div className={cn("p-1")}>
                        {trend.isUp ? (
                          <TrendingUp className="w-3 h-3 text-red-600" />
                        ) : (
                          <TrendingDown className="w-3 h-3 text-green-600" />
                        )}
                      </div>
                      <span
                        className={cn(
                          "text-xs font-medium",
                          trend.isUp ? "text-red-600" : "text-green-600"
                        )}
                      >
                        {trend.isUp ? "+" : ""}
                        {trend.percentageChange.toFixed(2)}%
                      </span>
                    </span>
                  </div>
                )}
              </div>
            );
          },
          meta: { label: "Mid Rate (ZiG)", variant: "number" },
        },
        {
          accessorKey: "bid_rate_zwg",
          header: "Bid",
          cell: ({ row }) =>
            Number.parseFloat(row.original.bid_rate_zwg).toFixed(4),
          meta: { label: "Bid (ZiG)", variant: "number" },
        },
        {
          accessorKey: "ask_rate_zwg",
          header: "Ask",
          cell: ({ row }) =>
            Number.parseFloat(row.original.ask_rate_zwg).toFixed(4),
          meta: { label: "Ask (ZiG)", variant: "number" },
        },
      ],
    },
  ];

  const table = useReactTable({
    data,
    columns,
    state: {
      columnFilters,
      sorting,
    },
    onColumnFiltersChange: setColumnFilters,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <DataTable table={table}>
      <DataTableToolbar table={table}>
        <DateSelector />
      </DataTableToolbar>
    </DataTable>
  );
}
