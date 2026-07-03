"use client";

import { HeroSection } from "@/components/home/HeroSection";
import { SpecialsSection } from "@/components/home/SpecialsSection";
import { ChefSection } from "@/components/home/ChefSection";
import { StorySection } from "@/components/home/StorySection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { EventsSection } from "@/components/home/EventsSection";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { FAQSection } from "@/components/home/FAQSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <SpecialsSection />
      <ChefSection />
      <StorySection />
      <TestimonialsSection />
      <EventsSection />
      <GalleryPreview />
      <FAQSection />
    </>
  );
}
