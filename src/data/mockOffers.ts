import { Offer } from "@/types";

function daysFromNow(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split("T")[0];
}

function hoursAgo(hours: number): string {
  const d = new Date();
  d.setHours(d.getHours() - hours);
  return d.toISOString();
}

export const mockOffers: Offer[] = [
  // ── Commercial Bank ──────────────────────────────────────────
  {
    id: "cb-001",
    title: "15% Cashback at KFC & Pizza Hut",
    description: "Enjoy 15% cashback when you pay with your Commercial Bank credit card at KFC and Pizza Hut outlets island-wide.",
    bank: "Commercial Bank",
    category: "Dining",
    discountType: "Cashback",
    discountValue: "15%",
    merchant: "KFC / Pizza Hut",
    merchantDomain: "kfc.com",
    validFrom: daysFromNow(-5),
    validTo: daysFromNow(3),
    lastScraped: hoursAgo(2),
    isVerified: true,
    cardTypes: ["Visa", "Mastercard"],
    minSpend: "Rs. 1,500",
  },
  {
    id: "cb-002",
    title: "Up to 50% Off at Odel",
    description: "Get up to 50% discount at Odel on fashion and home goods when you use your Commercial Bank credit card.",
    bank: "Commercial Bank",
    category: "Fashion",
    discountType: "Discount",
    discountValue: "Up to 50%",
    merchant: "Odel",
    merchantDomain: "odel.lk",
    validFrom: daysFromNow(-2),
    validTo: daysFromNow(30),
    lastScraped: hoursAgo(2),
    isVerified: true,
    cardTypes: ["Visa", "Mastercard"],
  },
  {
    id: "cb-003",
    title: "10% Off Fuel at Ceylon Petroleum",
    description: "Save 10% on fuel purchases at any Ceylon Petroleum station using your ComBank Visa Credit Card.",
    bank: "Commercial Bank",
    category: "Fuel",
    discountType: "Discount",
    discountValue: "10%",
    merchant: "Ceylon Petroleum",
    merchantDomain: "ceypetco.gov.lk",
    validFrom: daysFromNow(0),
    validTo: daysFromNow(60),
    lastScraped: hoursAgo(1),
    isVerified: false,
    cardTypes: ["Visa"],
  },

  // ── HNB ─────────────────────────────────────────────────────
  {
    id: "hnb-001",
    title: "20% Off Dining at The Hilton Colombo",
    description: "HNB credit cardholders enjoy 20% off food and beverage at all Hilton Colombo restaurants.",
    bank: "HNB",
    category: "Dining",
    discountType: "Discount",
    discountValue: "20%",
    merchant: "Hilton Colombo",
    merchantDomain: "hilton.com",
    validFrom: daysFromNow(-10),
    validTo: daysFromNow(20),
    lastScraped: hoursAgo(3),
    isVerified: true,
    cardTypes: ["Visa", "Mastercard", "Amex"],
    minSpend: "Rs. 2,000",
  },
  {
    id: "hnb-002",
    title: "12% Cashback on Online Shopping",
    description: "Earn 12% cashback on all online purchases made with your HNB Visa credit card on selected e-commerce platforms.",
    bank: "HNB",
    category: "Online",
    discountType: "Cashback",
    discountValue: "12%",
    merchant: "All Online Stores",
    merchantDomain: "daraz.lk",
    validFrom: daysFromNow(0),
    validTo: daysFromNow(14),
    lastScraped: hoursAgo(4),
    isVerified: true,
    cardTypes: ["Visa"],
  },
  {
    id: "hnb-003",
    title: "0% Instalment at Singer",
    description: "Purchase electronics and appliances at Singer on 0% interest instalment plans up to 36 months.",
    bank: "HNB",
    category: "Shopping",
    discountType: "Instalments",
    discountValue: "0% up to 36M",
    merchant: "Singer",
    merchantDomain: "singersl.com",
    validFrom: daysFromNow(-30),
    validTo: daysFromNow(90),
    lastScraped: hoursAgo(5),
    isVerified: false,
    cardTypes: ["Mastercard"],
  },

  // ── Sampath Bank ─────────────────────────────────────────────
  {
    id: "smp-001",
    title: "25% Off at Keells Super",
    description: "Save 25% on your grocery bill at all Keells Super outlets with Sampath Bank credit cards every Wednesday.",
    bank: "Sampath Bank",
    category: "Supermarket",
    discountType: "Discount",
    discountValue: "25%",
    merchant: "Keells Super",
    merchantDomain: "keells.com",
    validFrom: daysFromNow(-1),
    validTo: daysFromNow(7),
    lastScraped: hoursAgo(1),
    isVerified: true,
    cardTypes: ["Visa", "Mastercard"],
    minSpend: "Rs. 3,000",
  },
  {
    id: "smp-002",
    title: "15% Off Travel Bookings – MakeMyTrip",
    description: "Get 15% off on flight and hotel bookings via MakeMyTrip when paying with Sampath Bank credit card.",
    bank: "Sampath Bank",
    category: "Travel",
    discountType: "Discount",
    discountValue: "15%",
    merchant: "MakeMyTrip",
    merchantDomain: "makemytrip.com",
    validFrom: daysFromNow(0),
    validTo: daysFromNow(45),
    lastScraped: hoursAgo(6),
    isVerified: true,
    cardTypes: ["Visa"],
  },

  // ── BOC ───────────────────────────────────────────────────────
  {
    id: "boc-001",
    title: "10% Cashback at Cargills Food City",
    description: "BOC credit cardholders receive 10% cashback on purchases at all Cargills Food City outlets.",
    bank: "BOC",
    category: "Supermarket",
    discountType: "Cashback",
    discountValue: "10%",
    merchant: "Cargills Food City",
    merchantDomain: "cargillsceylon.com",
    validFrom: daysFromNow(-3),
    validTo: daysFromNow(28),
    lastScraped: hoursAgo(8),
    isVerified: true,
    cardTypes: ["Visa", "Mastercard"],
    minSpend: "Rs. 1,000",
  },
  {
    id: "boc-002",
    title: "Free Health Checkup at Asiri Hospital",
    description: "BOC Mastercard holders get a complimentary basic health checkup at Asiri Hospital Colombo.",
    bank: "BOC",
    category: "Health",
    discountType: "Discount",
    discountValue: "Free Checkup",
    merchant: "Asiri Hospital",
    merchantDomain: "asirihealth.com",
    validFrom: daysFromNow(1),
    validTo: daysFromNow(60),
    lastScraped: hoursAgo(3),
    isVerified: false,
    cardTypes: ["Mastercard"],
  },

  // ── Nations Trust Bank ────────────────────────────────────────
  {
    id: "ntb-001",
    title: "30% Off Movies at PVR Cinemas",
    description: "NTB credit cardholders enjoy 30% off on all movie tickets at PVR Cinemas on weekends.",
    bank: "Nations Trust Bank",
    category: "Entertainment",
    discountType: "Discount",
    discountValue: "30%",
    merchant: "PVR Cinemas",
    merchantDomain: "pvrcinemas.com",
    validFrom: daysFromNow(-7),
    validTo: daysFromNow(21),
    lastScraped: hoursAgo(2),
    isVerified: true,
    cardTypes: ["Visa", "Mastercard", "Amex"],
  },
  {
    id: "ntb-002",
    title: "20% Cashback on Uber Rides",
    description: "Get 20% cashback on all Uber rides booked and paid with your NTB Visa credit card.",
    bank: "Nations Trust Bank",
    category: "Travel",
    discountType: "Cashback",
    discountValue: "20%",
    merchant: "Uber",
    merchantDomain: "uber.com",
    validFrom: daysFromNow(0),
    validTo: daysFromNow(30),
    lastScraped: hoursAgo(4),
    isVerified: true,
    cardTypes: ["Visa"],
    minSpend: "Rs. 500",
  },

  // ── Seylan Bank ───────────────────────────────────────────────
  {
    id: "sey-001",
    title: "15% Off at Nail Spa & Salon",
    description: "Seylan credit cards give you 15% off at all partner nail spas and beauty salons island-wide.",
    bank: "Seylan Bank",
    category: "Health",
    discountType: "Discount",
    discountValue: "15%",
    merchant: "Partner Salons",
    merchantDomain: "seylan.lk",
    validFrom: daysFromNow(-5),
    validTo: daysFromNow(25),
    lastScraped: hoursAgo(6),
    isVerified: false,
    cardTypes: ["Visa", "Mastercard"],
  },

  // ── DFCC Bank ─────────────────────────────────────────────────
  {
    id: "dfcc-001",
    title: "0% Instalment on Laptops – Abans",
    description: "Purchase any laptop at Abans on 0% instalment plans up to 24 months with DFCC Bank credit card.",
    bank: "DFCC Bank",
    category: "Shopping",
    discountType: "Instalments",
    discountValue: "0% up to 24M",
    merchant: "Abans",
    merchantDomain: "abans.lk",
    validFrom: daysFromNow(-15),
    validTo: daysFromNow(75),
    lastScraped: hoursAgo(10),
    isVerified: true,
    cardTypes: ["Visa", "Mastercard"],
    minSpend: "Rs. 25,000",
  },

  // ── Standard Chartered ────────────────────────────────────────
  {
    id: "sc-001",
    title: "10x Reward Points at Selected Merchants",
    description: "Earn 10x reward points on dining, travel, and online purchases with your Standard Chartered credit card.",
    bank: "Standard Chartered",
    category: "Dining",
    discountType: "Points",
    discountValue: "10x Points",
    merchant: "Selected Merchants",
    merchantDomain: "sc.com",
    validFrom: daysFromNow(0),
    validTo: daysFromNow(90),
    lastScraped: hoursAgo(1),
    isVerified: true,
    cardTypes: ["Visa", "Mastercard"],
  },

  // ── People's Bank ─────────────────────────────────────────────
  {
    id: "pb-001",
    title: "10% Off at Pharmacies Island-wide",
    description: "People's Bank cardholders get 10% off at all partnered pharmacies including Osusala and Keells Pharmacy.",
    bank: "People's Bank",
    category: "Health",
    discountType: "Discount",
    discountValue: "10%",
    merchant: "Osusala / Keells Pharmacy",
    merchantDomain: "keells.com",
    validFrom: daysFromNow(-2),
    validTo: daysFromNow(40),
    lastScraped: hoursAgo(7),
    isVerified: true,
    cardTypes: ["Visa"],
  },

  // ── Pan Asia Bank ─────────────────────────────────────────────
  {
    id: "pab-001",
    title: "5% Cashback on Fuel – All Stations",
    description: "Pan Asia Bank Visa credit card holders earn 5% cashback on fuel purchases at any fuel station.",
    bank: "Pan Asia Bank",
    category: "Fuel",
    discountType: "Cashback",
    discountValue: "5%",
    merchant: "All Fuel Stations",
    merchantDomain: "iocl.com",
    validFrom: daysFromNow(-10),
    validTo: daysFromNow(50),
    lastScraped: hoursAgo(9),
    isVerified: false,
    cardTypes: ["Visa"],
    minSpend: "Rs. 500",
  },
];

// ── Lookup tables ────────────────────────────────────────────────

export const BANKS = [
  "Commercial Bank",
  "HNB",
  "Sampath Bank",
  "BOC",
  "People's Bank",
  "Nations Trust Bank",
  "Seylan Bank",
  "DFCC Bank",
  "Pan Asia Bank",
  "Standard Chartered",
] as const;

export const CATEGORIES = [
  "Dining",
  "Shopping",
  "Fuel",
  "Travel",
  "Supermarket",
  "Health",
  "Entertainment",
  "Online",
  "Fashion",
] as const;

export const BANK_COLORS: Record<string, string> = {
  "Commercial Bank":  "#d32f2f",
  "HNB":             "#1565c0",
  "Sampath Bank":    "#2e7d32",
  "BOC":             "#6a1b9a",
  "People's Bank":   "#e65100",
  "Nations Trust Bank": "#00838f",
  "Seylan Bank":     "#c62828",
  "DFCC Bank":       "#0277bd",
  "Pan Asia Bank":   "#283593",
  "Standard Chartered": "#00897b",
};

export const BANK_SHORT: Record<string, string> = {
  "Commercial Bank":    "CB",
  "HNB":               "HNB",
  "Sampath Bank":      "SPB",
  "BOC":               "BOC",
  "People's Bank":     "PB",
  "Nations Trust Bank":"NTB",
  "Seylan Bank":       "SEY",
  "DFCC Bank":         "DFCC",
  "Pan Asia Bank":     "PAB",
  "Standard Chartered":"SCB",
};

/** Official website domain for each bank (used for logo fetching) */
export const BANK_DOMAINS: Record<string, string> = {
  "Commercial Bank":    "combank.lk",
  "HNB":               "hnb.net",
  "Sampath Bank":      "sampath.lk",
  "BOC":               "boc.lk",
  "People's Bank":     "peoplesbank.lk",
  "Nations Trust Bank":"ntb.lk",
  "Seylan Bank":       "seylan.lk",
  "DFCC Bank":         "dfcc.lk",
  "Pan Asia Bank":     "panasiabank.lk",
  "Standard Chartered":"sc.com",
};

/** Clearbit logo — best for well-known international merchants */
export function clearbitLogo(domain: string): string {
  return `https://logo.clearbit.com/${domain}`;
}

/**
 * Google's high-res favicon service — 128 px, works for any website
 * including Sri Lankan banks that Clearbit doesn't index.
 */
export function googleFavicon(domain: string, size = 128): string {
  return (
    `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON` +
    `&fallback_opts=TYPE,SIZE,URL&url=https://${domain}&size=${size}`
  );
}
