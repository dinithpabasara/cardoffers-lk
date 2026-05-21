"use client";

import { Button, Chip, Dropdown } from "@heroui/react";
import { Search, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { Bank, DateFilter, OfferCategory } from "@/types";
import { BANKS, CATEGORIES } from "@/data/mockOffers";

interface FilterBarProps {
  selectedBank: Bank | "all";
  selectedCategory: OfferCategory | "all";
  selectedDate: DateFilter;
  searchQuery: string;
  onBankChange: (bank: Bank | "all") => void;
  onCategoryChange: (cat: OfferCategory | "all") => void;
  onDateChange: (date: DateFilter) => void;
  onSearchChange: (q: string) => void;
  resultCount: number;
}

const DATE_FILTERS: { key: DateFilter; label: string }[] = [
  { key: "all", label: "All Dates" },
  { key: "today", label: "Today" },
  { key: "tomorrow", label: "Tomorrow" },
  { key: "this-week", label: "This Week" },
  { key: "this-month", label: "This Month" },
];

export default function FilterBar({
  selectedBank,
  selectedCategory,
  selectedDate,
  searchQuery,
  onBankChange,
  onCategoryChange,
  onDateChange,
  onSearchChange,
  resultCount,
}: FilterBarProps) {
  const hasActiveFilters =
    selectedBank !== "all" || selectedCategory !== "all" || selectedDate !== "all" || searchQuery;

  const clearAll = () => {
    onBankChange("all");
    onCategoryChange("all");
    onDateChange("all");
    onSearchChange("");
  };

  return (
    <div className="mb-8">
      {/* Search + result count */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative max-w-sm flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search offers, merchants, banks..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-slate-800 placeholder:text-slate-400 transition-all"
          />
        </div>
        <div className="flex items-center gap-1.5 text-slate-500 text-sm">
          <SlidersHorizontal size={14} />
          <span>
            <strong className="text-slate-800">{resultCount}</strong>{" "}
            offer{resultCount !== 1 ? "s" : ""}
          </span>
        </div>
        {hasActiveFilters && (
          <Button
            size="sm"
            variant="ghost"
            className="text-rose-500 hover:text-rose-600 text-xs rounded-full gap-1"
            onPress={clearAll}
          >
            <X size={14} />
            Clear all
          </Button>
        )}
      </div>

      {/* Filters row */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Date chips */}
        {DATE_FILTERS.map((df) => (
          <button
            key={df.key}
            onClick={() => onDateChange(df.key)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all select-none cursor-pointer ${
              selectedDate === df.key
                ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-600"
            }`}
          >
            {df.label}
          </button>
        ))}

        <div className="h-5 w-px bg-slate-200 mx-1 hidden sm:block" />

        {/* Bank dropdown */}
        <Dropdown>
          <Dropdown.Trigger>
            <button
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                selectedBank !== "all"
                  ? "bg-blue-50 text-blue-700 border-blue-300"
                  : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
              }`}
            >
              {selectedBank === "all" ? "All Banks" : selectedBank}
              <ChevronDown size={12} />
            </button>
          </Dropdown.Trigger>
          <Dropdown.Popover>
            <Dropdown.Menu>
              <Dropdown.Item
                onAction={() => onBankChange("all")}
                className={selectedBank === "all" ? "font-bold text-blue-600" : ""}
              >
                All Banks
              </Dropdown.Item>
              {BANKS.map((bank) => (
                <Dropdown.Item
                  key={bank}
                  onAction={() => onBankChange(bank as Bank)}
                  className={selectedBank === bank ? "font-bold text-blue-600" : ""}
                >
                  {bank}
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>

        {/* Category dropdown */}
        <Dropdown>
          <Dropdown.Trigger>
            <button
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                selectedCategory !== "all"
                  ? "bg-blue-50 text-blue-700 border-blue-300"
                  : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
              }`}
            >
              {selectedCategory === "all" ? "All Categories" : selectedCategory}
              <ChevronDown size={12} />
            </button>
          </Dropdown.Trigger>
          <Dropdown.Popover>
            <Dropdown.Menu>
              <Dropdown.Item
                onAction={() => onCategoryChange("all")}
                className={selectedCategory === "all" ? "font-bold text-blue-600" : ""}
              >
                All Categories
              </Dropdown.Item>
              {CATEGORIES.map((cat) => (
                <Dropdown.Item
                  key={cat}
                  onAction={() => onCategoryChange(cat as OfferCategory)}
                  className={selectedCategory === cat ? "font-bold text-blue-600" : ""}
                >
                  {cat}
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
      </div>
    </div>
  );
}
