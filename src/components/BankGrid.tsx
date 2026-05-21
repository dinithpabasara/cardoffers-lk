"use client";

import { Card, Chip } from "@heroui/react";
import { BANKS, BANK_COLORS, BANK_SHORT, BANK_DOMAINS, googleFavicon, mockOffers } from "@/data/mockOffers";
import { Bank } from "@/types";
import LogoWithFallback from "./LogoWithFallback";

interface BankGridProps {
  onBankSelect: (bank: Bank) => void;
}

export default function BankGrid({ onBankSelect }: BankGridProps) {
  const offerCountByBank = BANKS.reduce(
    (acc, bank) => {
      acc[bank] = mockOffers.filter((o) => o.bank === bank).length;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <section id="banks" className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
            Browse by Bank
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto">
            Click any bank to instantly filter all their current credit card offers.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {BANKS.map((bank) => {
            const color  = BANK_COLORS[bank]  ?? "#1e3a5f";
            const short  = BANK_SHORT[bank]   ?? "BNK";
            const domain = BANK_DOMAINS[bank] ?? "";
            const count  = offerCountByBank[bank] ?? 0;

            return (
              <button
                key={bank}
                onClick={() => onBankSelect(bank as Bank)}
                className="w-full text-left focus:outline-none group"
              >
                <Card className="bg-white border border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all duration-200 cursor-pointer">
                  {/* Coloured top accent line */}
                  <div className="h-1 w-full rounded-t-xl" style={{ background: color }} />

                  <Card.Content className="items-center text-center px-4 py-5 flex flex-col gap-3">
                    {/* Bank logo */}
                    <LogoWithFallback
                      src={googleFavicon(domain)}
                      alt={`${bank} logo`}
                      fallbackText={short}
                      fallbackBg={color}
                      wrapperClassName="w-14 h-14 rounded-2xl overflow-hidden flex items-center justify-center bg-white border border-slate-100 shadow-md group-hover:scale-110 transition-transform duration-200"
                      imgClassName="w-full h-full object-contain p-1.5"
                      fallbackClassName="text-white text-sm font-bold"
                    />

                    {/* Bank name */}
                    <p className="text-xs font-semibold text-slate-700 leading-snug text-center">
                      {bank}
                    </p>

                    {/* Offer count badge */}
                    <span
                      className="text-[11px] font-bold rounded-full px-2.5 py-0.5"
                      style={{ backgroundColor: `${color}18`, color }}
                    >
                      {count} offer{count !== 1 ? "s" : ""}
                    </span>
                  </Card.Content>
                </Card>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
