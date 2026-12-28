export type ServiceCategorySlug =
  | "coding-programming-website"
  | "video-photo-editing"
  | "academic-document-service";

export type CategoryAccent = "blue" | "lilac" | "mint" | "cream";

export interface ServiceCategory {
  slug: ServiceCategorySlug;
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  extendedDescription: string;
  accent: CategoryAccent;
  accentHex: string;
  deliverables: string[];
  tools: string[];
  slaEstimate: string;
  startingPrice: string;
  highlights: {
    label: string;
    value: string;
  }[];
  subServices: {
    name: string;
    desc: string;
    priceRange: string;
    eta: string;
  }[];
  categoryFaqs: {
    q: string;
    a: string;
  }[];
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  accentHex: string;
  badge: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  accentHex: string;
  note: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: ServiceCategorySlug;
  categoryLabel: string;
  clientType: string;
  year: string;
  summary: string;
  deliverables: string[];
  stackOrTools: string[];
  duration: string;
  accentHex: string;
  visualPattern: "code" | "media" | "academic";
  metrics: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  liveUrl?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  category: string;
  rating: number;
  quote: string;
  projectTitle: string;
  accentHex: string;
}

export interface PricingPackage {
  id: string;
  category: ServiceCategorySlug;
  tier: string;
  subtitle: string;
  price: string;
  unit: string;
  popular?: boolean;
  accentHex: string;
  features: string[];
  eta: string;
}

export interface PriceListRow {
  id: string;
  category: ServiceCategorySlug;
  categoryLabel: string;
  serviceName: string;
  scope: string;
  price: string;
  eta: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  tag: string;
}

export type OrderStatus =
  | "menunggu_dp"
  | "sedang_dikerjakan"
  | "review_revisi"
  | "selesai";

export type PaymentStatus = "belum_bayar" | "dp_terverifikasi" | "lunas";

export interface OrderTimelineEvent {
  id: string;
  title: string;
  description: string;
  created_at: string;
  is_completed: boolean;
}

export interface CustomerOrder {
  id: string;
  order_code: string;
  customer_name: string;
  customer_whatsapp: string;
  category_slug: ServiceCategorySlug;
  category_label: string;
  package_name: string;
  project_title: string;
  status: OrderStatus;
  progress: number;
  payment_status: PaymentStatus;
  total_price: string;
  paid_amount: string;
  remaining_amount: string;
  deadline: string;
  assigned_partner: string;
  preview_url?: string;
  deliverable_url?: string;
  notes: string;
  created_at: string;
  timeline: OrderTimelineEvent[];
}
