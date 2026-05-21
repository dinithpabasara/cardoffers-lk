"use client";

import { useState, useMemo } from "react";
import { Button } from "@heroui/react";
import { PackageSearch } from "lucide-react";
import OfferCard from "./OfferCard";
import FilterBar from "./FilterBar";
import { mockOffers } from "@/data/mockOffers";
import { Bank, DateFilter, Offer, OfferCategory } from "@/types";

interface OffersGridProps {
  preselectedBank?: Bank;
  onBankChange?: (bank: Bank | "all") => void;
}

function isInDateRange(offer: Offer, filter: DateFilter): boolean {
  if (filter === "all") return true;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const offerStart = new Date(offer.validFrom);
  const offerEnd = new Date(offer.validTo);
  offerEnd.setHours(23, 59, 59);
  const isActive = offerStart <= now && offerEnd >= today;
  if (!isActive) return false;
  switch (filter) {
    case "today": {
      const todayEnd = new Date(today);
      todayEnd.setHours(23, 59, 59);
      return offerStart <= todayEnd && offerEnd >= today;
    }
    case "tomorrow": {
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);
      const tomorrowEnd = new Date(tomorrow);
      tomorrowEnd.setHours(23, 59, 59);
      return offerStart <= tomorrowEnd && offerEnd >= tomorrow;
    }
    case "this-week": {
      const weekEnd = new Date(today);
      weekEnd.setDate(today.getDate() + 7);
      return offerStart <= weekEnd && offerEnd >= today;
    }
    case "this-month": {
      const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);
      return offerStart <= monthEnd && offerEnd >= today;
    }
    default:
      return true;
  }
}

const PAGE_SIZE = 9;

export default function OffersGrid({ preselectedBank, onBankChange }: OffersGridProps) {
  const [selectedBank, setSelectedBank] = useState<Bank | "all">(preselectedBank ?? "all");
  const [selectedCategory, setSelectedCategory] = useState<OfferCategory | "all">("all");
  const [selectedDate, setSelectedDate] = useState<DateFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);

  const handleBankChange = (bank: Bank | "all") => {
    setSelectedBank(bank);
    setPage(1);
    onBankChange?.(bank);
  };

  const filteredOffers = useMemo(() => {
    return mockOffers.filter((offer) => {
      if (selectedBank !== "all" && offer.bank !== selectedBank) return false;
      if (selectedCategory !== "all" && offer.category !== selectedCategory) return false;
      if (!isInDateRange(offer, selectedDate)) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (
          !offer.title.toLowerCase().includes(q) &&
          !offer.merchant.toLowerCase().includes(q) &&
          !offer.bank.toLowerCase().includes(q) &&
          !offer.category.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });
  }, [selectedBank, selectedCategory, selectedDate, searchQuery]);

  const paginatedOffers = filteredOffers.slice(0, page * PAGE_SIZE);
  const hasMore = paginatedOffers.length < filteredOffers.length;

  return (
    <section id="offers" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">
            {selectedBank === "all" ? "All Active Offers" : `${selectedBank} Offers`}
          </h2>
          <p className="text-slate-500 text-sm">
            Scraped from official bank websites and updated every 6 hours.
          </p>
        </div>

        {/* Filters */}
        <FilterBar
          selectedBank={selectedBank}
          selectedCategory={selectedCategory}
          selectedDate={selectedDate}
          searchQuery={searchQuery}
          onBankChange={handleBankChange}
          onCategoryChange={(cat) => { setSelectedCategory(cat); setPage(1); }}
          onDateChange={(d) => { setSelectedDate(d); setPage(1); }}
          onSearchChange={(q) => { setSearchQuery(q); setPage(1); }}
          resultCount={filteredOffers.length}
        />

        {/* Grid */}
        {filteredOffers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <PackageSearch size={48} className="text-slate-300 mb-4" />
            <h3 className="text-lg font-semibold text-slate-700 mb-1">No offers found</h3>
            <p className="text-slate-400 text-sm max-w-sm">
              Try adjusting your filters or broadening your search to see more results.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {paginatedOffers.map((offer) => (
                <OfferCard key={offer.id} offer={offer} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-10 flex justify-center">
                <Button
                  variant="outline"
                  className="border-blue-300 text-blue-600 font-semibold rounded-full px-8"
                  onPress={() => setPage((p) => p + 1)}
                >
                  Load More Offers
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
