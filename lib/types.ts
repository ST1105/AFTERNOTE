export type NavLink = {
  label: string;
  href: string;
};

export type Feature = {
  icon: "pencil" | "camera" | "folder" | "refresh" | "clip" | "sticky" | "share" | "relax" | "heart";
  title: string;
  description: string;
};

export type Step = {
  number: number;
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  rating: number;
};

export type PricingPlan = {
  name: string;
  price: string;
  priceNote?: string;
  description: string;
  features: string[];
  popular?: boolean;
  ctaLabel: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};
