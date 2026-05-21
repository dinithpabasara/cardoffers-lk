"use client";

import { Button } from "@heroui/react";
import { ArrowRight, Sparkles, TrendingUp, Shield } from "lucide-react";

const stats = [
  { label: "Active Offers", value: "450+", icon: <Sparkles size={16} /> },
  { label: "Banks Tracked", value: "10", icon: <TrendingUp size={16} /> },
  { label: "Verified Deals", value: "80%", icon: <Shield size={16} /> },
];

export default function Hero() {
  return (
    <section className="hero-gradient text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="text-center max-w-3xl mx-auto">
          {/* Live badge */}
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-2 border border-white/30 text-white/90 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Sri Lanka&apos;s #1 Credit Card Offers Hub
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight">
            All Bank Offers.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
              One Place.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-white/75 mb-10 leading-relaxed max-w-2xl mx-auto">
            Discover the best Sri Lankan credit card deals — cashback, discounts,
            and instalment plans from all major banks, updated every 6 hours.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() =>
                document.getElementById("offers")?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center gap-2 bg-white text-blue-700 font-bold hover:bg-blue-50 shadow-lg shadow-blue-900/30 rounded-full px-8 h-12 text-base transition-all w-full sm:w-auto justify-center"
            >
              Browse All Offers
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() =>
                document.getElementById("banks")?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center justify-center gap-2 border border-white/40 text-white hover:bg-white/10 rounded-full px-8 h-12 text-base transition-all w-full sm:w-auto"
            >
              Filter by Bank
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card rounded-2xl p-4 text-center">
              <div className="flex items-center justify-center gap-1 text-blue-300 mb-1">
                {stat.icon}
                <span className="text-2xl sm:text-3xl font-extrabold text-white">
                  {stat.value}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/60 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
