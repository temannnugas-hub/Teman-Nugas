import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { OurServiceSection } from "@/components/sections/OurServiceSection";
import { FiturServiceSection } from "@/components/sections/FiturServiceSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { PortofolioSection } from "@/components/sections/PortofolioSection";
import { TestimoniSection } from "@/components/sections/TestimoniSection";
import { CategoryPreviewSection } from "@/components/sections/CategoryPreviewSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { DashboardPreviewSection } from "@/components/sections/DashboardPreviewSection";
import { FaqContactSection } from "@/components/sections/FaqContactSection";

export default function HomePage() {
  return (
    <div className="bg-obsidian-900">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Our Service (Interactive Spotlight Layout) */}
      <OurServiceSection />

      {/* 3. Fitur Service */}
      <FiturServiceSection />

      {/* 4. How It Works */}
      <HowItWorksSection />

      {/* 5. Portofolio */}
      <PortofolioSection />

      {/* 6. Testimoni */}
      <TestimoniSection />

      {/* 8. Detail Kategori Overview */}
      <CategoryPreviewSection />

      {/* 9. Daftar Layanan & Harga */}
      <PricingSection />

      {/* 10. Customer Dashboard Preview */}
      <DashboardPreviewSection />

      {/* 7. FAQ & Contact (Direct WhatsApp Order & Payment) */}
      <FaqContactSection />
    </div>
  );
}
