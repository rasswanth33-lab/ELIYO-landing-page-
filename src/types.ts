export interface Feature {
  id: string;
  title: string;
  description: string;
  badge?: string;
}

export interface ProblemItem {
  id: string;
  problem: string;
  solution: string;
  metric: string;
}

export interface ShowcaseScreen {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  content: string;
  rating: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceAnnually: number;
  description: string;
  features: string[];
  ctaText: string;
  popular?: boolean;
}
