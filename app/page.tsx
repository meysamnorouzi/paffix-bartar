import type { Metadata } from "next";
import Hero from "@/components/Hero";
import BenefitsMarquee from "@/components/BenefitsMarquee";
import CategoryGrid from "@/components/CategoryGrid";
import ProductShowcase from "@/components/ProductShowcase";
import FeatureBanner from "@/components/FeatureBanner";
import TopCollections from "@/components/TopCollections";
import ManufacturingSection from "@/components/ManufacturingSection";
import { ContactInfo, FaqSection } from "@/components/ContactSection";
import SocialFollow from "@/components/SocialFollow";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <BenefitsMarquee />
      <CategoryGrid />
      <ProductShowcase />
      <FeatureBanner />
      <TopCollections />
      <ManufacturingSection />
      <ContactInfo className="pb-[55px] pt-[56px] md:pb-[154px] md:pt-[142px]" />
      <SocialFollow />
      <FaqSection className="py-[65px] md:pb-[16px] md:pt-[101px]" />
    </>
  );
}
