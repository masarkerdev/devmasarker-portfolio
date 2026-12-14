export type Lang = "en" | "bn";

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  tech: string[];
  summary_en: string;
  summary_bn: string;
  body_en: string;
  body_bn: string;
  cover_url: string;
  gallery: string[];
  live_url: string;
  featured: boolean;
  sort_order: number;
  created_at?: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote_en: string;
  quote_bn: string;
  avatar_url: string;
  rating: number;
  sort_order: number;
  created_at?: string;
};

export type Message = {
  id: string;
  name: string;
  email: string;
  budget: string;
  message: string;
  read: boolean;
  created_at: string;
};
