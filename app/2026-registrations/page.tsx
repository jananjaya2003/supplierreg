"use client";

import { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import registrations from "@/lib/2026-registrations.json";

type RegistrationSheetRow = (typeof registrations)[number];

const money = (value: number | null) =>
  value === null ? "—" : new Intl.NumberFormat("en-LK", { maximumFractionDigits: 2 }).format(value);

export default function Registrations2026Page() {
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return registrations;
    return registrations.filter((row) =>
      [row.no, row.institute, row.closingDate, row.methodOfPayment, row.payment, row.otherCharges, row.remarks]
        .some((value) => value !== null && String(value).toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">2026 Registrations</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Registration rows from Sheet1 of the supplied workbook.
          </p>
        </div>
        <a className="btn-outline" href="/2026-registrations.xlsx" download="Supplier Registration status 2.xlsx">
          <Download className="h-4 w-4" /> Download workbook
        </a>
      </div>

      <section className="glass overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              className="input pl-9"
              placeholder="Search registrations…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search 2026 registrations"
            />
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Showing {visible.length} of {registrations.length} rows
          </span>
        </div>

        <div className="max-h-[72vh] overflow-auto">
          <table className="w-full min-w-[900px] border-collapse text-left text-sm">
            <thead className="sticky top-0 z-10 bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3 font-medium">No</th>
                <th className="px-4 py-3 font-medium">Institute</th>
                <th className="px-4 py-3 font-medium">Closing date</th>
                <th className="px-4 py-3 font-medium">Method of payment</th>
                <th className="px-4 py-3 text-right font-medium">Payment</th>
                <th className="px-4 py-3 text-right font-medium">Other charges</th>
                <th className="px-4 py-3 font-medium">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {visible.map((row: RegistrationSheetRow, index: number) => (
                <tr key={`${row.no ?? "row"}-${row.institute}-${index}`} className="hover:bg-slate-900/[0.025] dark:hover:bg-white/[0.025]">
                  <td className="whitespace-nowrap px-4 py-3 tabular-nums text-slate-500">{row.no ?? "—"}</td>
                  <td className="px-4 py-3 font-medium">{row.institute}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.closingDate ?? "—"}</td>
                  <td className="px-4 py-3">{row.methodOfPayment ?? "—"}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums">{money(row.payment)}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums">{money(row.otherCharges)}</td>
                  <td className="min-w-56 px-4 py-3 text-slate-500 dark:text-slate-400">{row.remarks ?? "—"}</td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-slate-500">No matching registrations.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
