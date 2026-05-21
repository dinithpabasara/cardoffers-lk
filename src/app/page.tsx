"use client";

import { useState } from "react";
import SiteNavbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BankGrid from "@/components/BankGrid";
import OffersGrid from "@/components/OffersGrid";
import Footer from "@/components/Footer";
import { Bank } from "@/types";

export default function Home() {
  const [selectedBank, setSelectedBank] = useState<Bank | "all">("all");

  const handleBankSelectFromGrid = (bank: Bank) => {
    setSelectedBank(bank);
    setTimeout(() => {
      document.getElementById("offers")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SiteNavbar />
      <main className="flex-1">
        <Hero />
        <BankGrid onBankSelect={handleBankSelectFromGrid} />
        <OffersGrid
          preselectedBank={selectedBank === "all" ? undefined : selectedBank}
          onBankChange={setSelectedBank}
        />
      </main>
      <Footer />
    </div>
  );
}
