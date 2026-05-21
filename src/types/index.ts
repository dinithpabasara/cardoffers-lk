export type Bank =
  | "Commercial Bank"
  | "HNB"
  | "Sampath Bank"
  | "BOC"
  | "People's Bank"
  | "Nations Trust Bank"
  | "Seylan Bank"
  | "DFCC Bank"
  | "Pan Asia Bank"
  | "Standard Chartered";

export type OfferCategory =
  | "Dining"
  | "Shopping"
  | "Fuel"
  | "Travel"
  | "Supermarket"
  | "Health"
  | "Entertainment"
  | "Online"
  | "Fashion";

export type DiscountType = "Cashback" | "Discount" | "Instalments" | "Points";

export interface Offer {
  id: string;
  title: string;
  description: string;
  bank: Bank;
  category: OfferCategory;
  discountType: DiscountType;
  discountValue: string; // e.g. "15%" or "Up to Rs. 5,000"
  merchant: string;
  validFrom: string; // ISO date string
  validTo: string;   // ISO date string
  lastScraped: string; // ISO datetime string
  isVerified: boolean;
  imageUrl?: string;
  termsUrl?: string;
  minSpend?: string;
  cardTypes?: string[]; // e.g. ["Visa", "Mastercard"]
  merchantDomain?: string; // e.g. "kfc.com" — used to fetch merchant logo
}

export type DateFilter = "today" | "tomorrow" | "this-week" | "this-month" | "all";
