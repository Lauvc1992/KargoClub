"use client";

import { ChevronDown } from "lucide-react";
import { BIKE_BRANDS } from "@/lib/catalog";

export function BrandSelect({
  value,
  onChange,
  placeholder,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  label: string;
}) {
  return (
    <div className="relative">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-2xl border border-line bg-card px-4 py-3.5 pr-12 text-base text-moss outline-none transition focus:border-ochre focus:ring-4 focus:ring-ochre/20"
      >
        <option value="">{placeholder}</option>
        {BIKE_BRANDS.map((b) => (
          <option key={b} value={b}>
            {b}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-moss/60" />
    </div>
  );
}
