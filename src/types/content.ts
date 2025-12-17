export type NavLink = {
  label: string;
  href: string;
};

export type HeroStat = {
  label: string;
  value: string;
};

export type ServiceOffering = {
  title: string;
  description: string;
  features: string[];
  badge: string;
};

export type ProductHighlight = {
  name: string;
  description: string;
  priceRange: string;
  tags: string[];
};

export type TimelineStep = {
  title: string;
  detail: string;
  duration: string;
};

export type GalleryShot = {
  src: string;
  title: string;
  category: string;
};

export type SocialShowcase = {
  platform: string;
  handle: string;
  description: string;
  url: string;
  accent: "terra" | "deep" | "sage";
};

export type AiHighlight = {
  title: string;
  description: string;
  detail: string;
};

export type HeroColor = {
  name: string;
  code: string;
  image: string;
};

export type ContactLink = {
  label: string;
  value: string;
  href: string;
};

export type ComplianceHighlight = {
  title: string;
  detail: string;
};

export type FooterLink = {
  label: string;
  href: string;
};

export type QuoteOption = {
  label: string;
  value: string;
  priceImpact: number;
  description?: string;
};

export type QuoteCombo = {
  id: string;
  label: string;
  helper: string;
  options: QuoteOption[];
};

export type QuoteFaq = {
  question: string;
  answer: string;
};

export type InventoryProduct = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  stock: string;
  tags: string[];
  image: string;
  badge?: string;
};
