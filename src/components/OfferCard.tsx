"use client";

import { Card, Chip, Button, Tooltip } from "@heroui/react";
import { Clock, CheckCircle, AlertCircle, ExternalLink, Heart } from "lucide-react";
import { Offer } from "@/types";
import { BANK_COLORS, BANK_SHORT, BANK_DOMAINS, googleFavicon, clearbitLogo } from "@/data/mockOffers";
import LogoWithFallback from "./LogoWithFallback";

interface OfferCardProps {
  offer: Offer;
}

function formatTimeAgo(isoString: string): string {
  const now  = new Date();
  const past = new Date(isoString);
  const diffMins = Math.floor((now.getTime() - past.getTime()) / 60000);
  if (diffMins < 1)  return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${Math.floor(diffHours / 24)}d ago`;
}

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-LK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getDaysLeft(validTo: string): number {
  return Math.ceil((new Date(validTo).getTime() - Date.now()) / 86400000);
}

const CATEGORY_EMOJI: Record<string, string> = {
  Dining:        "🍽️",
  Shopping:      "🛍️",
  Fuel:          "⛽",
  Travel:        "✈️",
  Supermarket:   "🛒",
  Health:        "💊",
  Entertainment: "🎬",
  Online:        "💻",
  Fashion:       "👗",
};

const DISCOUNT_CHIP_COLOR: Record<
  string,
  "success" | "warning" | "danger" | "accent" | "default"
> = {
  Cashback:    "success",
  Discount:    "accent",
  Instalments: "warning",
  Points:      "danger",
};

export default function OfferCard({ offer }: OfferCardProps) {
  const daysLeft       = getDaysLeft(offer.validTo);
  const isExpiringSoon = daysLeft <= 3 && daysLeft >= 0;
  const isExpired      = daysLeft < 0;
  const bankColor      = BANK_COLORS[offer.bank] ?? "#1e3a5f";
  const bankShort      = BANK_SHORT[offer.bank]  ?? "BNK";
  const bankDomain     = BANK_DOMAINS[offer.bank] ?? "";

  return (
    <div className={`card-hover h-full ${isExpired ? "opacity-60" : ""}`}>
      <Card className="border border-slate-100 bg-white shadow-sm overflow-hidden h-full flex flex-col">
        {/* Bank colour bar */}
        <div className="h-1.5 w-full shrink-0" style={{ background: bankColor }} />

        <Card.Content className="p-4 flex flex-col gap-3 flex-1">

          {/* ── Row 1: Bank logo + name + verified + heart ── */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              {/* Bank logo — Google favicon service for Sri Lankan bank coverage */}
              <LogoWithFallback
                src={googleFavicon(bankDomain)}
                alt={`${offer.bank} logo`}
                fallbackText={bankShort}
                fallbackBg={bankColor}
                wrapperClassName="w-9 h-9 rounded-lg overflow-hidden flex items-center justify-center bg-white border border-slate-100 shadow-sm shrink-0"
                imgClassName="w-full h-full object-contain p-0.5"
                fallbackClassName="text-white text-[10px] font-bold"
              />

              <div>
                <p className="text-xs font-semibold text-slate-600 leading-none">
                  {offer.bank}
                </p>
                <div className="mt-0.5">
                  {offer.isVerified ? (
                    <Tooltip>
                      <Tooltip.Trigger>
                        <span className="flex items-center gap-0.5 text-green-600 cursor-help">
                          <CheckCircle size={11} />
                          <span className="text-[11px] font-semibold">Verified</span>
                        </span>
                      </Tooltip.Trigger>
                      <Tooltip.Content>
                        <p className="text-xs px-2 py-1">Manually verified by our team</p>
                      </Tooltip.Content>
                    </Tooltip>
                  ) : (
                    <Tooltip>
                      <Tooltip.Trigger>
                        <span className="flex items-center gap-0.5 text-amber-500 cursor-help">
                          <AlertCircle size={11} />
                          <span className="text-[11px] font-semibold">Unverified</span>
                        </span>
                      </Tooltip.Trigger>
                      <Tooltip.Content>
                        <p className="text-xs px-2 py-1">Auto-scraped, pending manual check</p>
                      </Tooltip.Content>
                    </Tooltip>
                  )}
                </div>
              </div>
            </div>

            <button
              aria-label="Save offer"
              className="text-slate-300 hover:text-rose-500 transition-colors p-1 -mr-1 -mt-1"
            >
              <Heart size={16} />
            </button>
          </div>

          {/* ── Row 2: Discount chip + category ── */}
          <div className="flex items-center gap-2 flex-wrap">
            <Chip
              size="sm"
              color={DISCOUNT_CHIP_COLOR[offer.discountType] ?? "default"}
              variant="primary"
              className="text-xs font-extrabold"
            >
              {offer.discountValue}
            </Chip>
            <span className="inline-flex items-center gap-1 text-xs text-slate-600 bg-slate-100 rounded-full px-2 py-0.5 font-medium">
              {CATEGORY_EMOJI[offer.category]} {offer.category}
            </span>
          </div>

          {/* ── Row 3: Title ── */}
          <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
            {offer.title}
          </h3>

          {/* ── Row 4: Merchant logo + name ── */}
          <div className="flex items-center gap-2.5 bg-slate-50 rounded-xl px-3 py-2">
            {offer.merchantDomain && (
              <LogoWithFallback
                src={clearbitLogo(offer.merchantDomain)}
                alt={`${offer.merchant} logo`}
                fallbackText={offer.merchant.slice(0, 2).toUpperCase()}
                fallbackBg="#64748b"
                wrapperClassName="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center bg-white border border-slate-200 shadow-sm shrink-0"
                imgClassName="w-full h-full object-contain p-0.5"
                fallbackClassName="text-white text-[9px] font-bold"
              />
            )}
            <div>
              <p className="text-[10px] text-slate-400 font-medium leading-none">Merchant</p>
              <p className="text-xs font-bold text-blue-600 mt-0.5">{offer.merchant}</p>
            </div>
          </div>

          {/* ── Row 5: Description ── */}
          <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
            {offer.description}
          </p>

          {/* ── Row 6: Card types + min spend ── */}
          <div className="flex items-center justify-between">
            {offer.cardTypes && offer.cardTypes.length > 0 && (
              <div className="flex gap-1">
                {offer.cardTypes.map((ct) => (
                  <span
                    key={ct}
                    className="text-[10px] font-semibold text-slate-500 bg-slate-100 rounded px-1.5 py-0.5"
                  >
                    {ct}
                  </span>
                ))}
              </div>
            )}
            {offer.minSpend && (
              <span className="text-[10px] text-slate-400 ml-auto">
                Min: {offer.minSpend}
              </span>
            )}
          </div>

          {/* ── Row 7: Expiry ── */}
          <div className="flex items-center justify-between text-xs mt-auto pt-1">
            <span className="text-slate-400">Ends {formatDate(offer.validTo)}</span>
            {isExpiringSoon && !isExpired && (
              <span className="text-[11px] font-extrabold text-red-500 animate-pulse">
                {daysLeft === 0 ? "Ends Today!" : `${daysLeft}d left`}
              </span>
            )}
            {isExpired && (
              <span className="text-[11px] font-semibold text-slate-400">Expired</span>
            )}
          </div>
        </Card.Content>

        {/* ── Footer: freshness + CTA ── */}
        <Card.Footer className="px-4 py-3 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between shrink-0">
          <Tooltip>
            <Tooltip.Trigger>
              <div className="flex items-center gap-1 text-slate-400 cursor-help">
                <Clock size={11} />
                <span className="text-[11px]">
                  Updated {formatTimeAgo(offer.lastScraped)}
                </span>
              </div>
            </Tooltip.Trigger>
            <Tooltip.Content>
              <p className="text-xs px-2 py-1">
                Last scraped from {offer.bank}&apos;s website
              </p>
            </Tooltip.Content>
          </Tooltip>

          <Button
            variant="ghost"
            size="sm"
            className="text-blue-600 hover:bg-blue-50 text-xs font-semibold rounded-full h-7 px-3 gap-1"
          >
            View Deal
            <ExternalLink size={12} />
          </Button>
        </Card.Footer>
      </Card>
    </div>
  );
}
