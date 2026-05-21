"use client";

import { Button, Chip } from "@heroui/react";
import { CreditCard, Bell, Search, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "All Offers", href: "#offers" },
  { label: "Banks", href: "#banks" },
  { label: "Categories", href: "#categories" },
  { label: "About", href: "#about" },
];

export default function SiteNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600">
            <CreditCard size={18} className="text-white" />
          </div>
          <div className="flex items-baseline gap-0.5">
            <span className="font-bold text-lg text-slate-900">CardOffers</span>
            <span className="font-bold text-blue-600 text-lg">.lk</span>
          </div>
          <span className="hidden sm:inline-flex items-center bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
            LIVE
          </span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden sm:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            isIconOnly
            variant="ghost"
            size="sm"
            aria-label="Search"
            className="hidden sm:flex"
          >
            <Search size={18} />
          </Button>
          <Button
            isIconOnly
            variant="ghost"
            size="sm"
            aria-label="Notifications"
            className="hidden sm:flex"
          >
            <Bell size={18} />
          </Button>
          <Button
            variant="primary"
            size="sm"
            className="hidden sm:flex bg-blue-600 text-white font-semibold px-4 rounded-full"
          >
            Save Offers
          </Button>
          <Button
            isIconOnly
            variant="ghost"
            size="sm"
            aria-label="Toggle menu"
            className="sm:hidden"
            onPress={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="sm:hidden bg-white border-t border-slate-100 px-4 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium text-slate-700 hover:text-blue-600 py-1"
            >
              {link.label}
            </a>
          ))}
          <Button
            variant="primary"
            className="bg-blue-600 text-white font-semibold rounded-full mt-2 w-full"
          >
            Save Offers
          </Button>
        </div>
      )}
    </header>
  );
}
