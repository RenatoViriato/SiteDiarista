"use client";

import { useCallback } from "react";
import { Header } from "@/components/agency/Header";
import { Footer } from "@/components/agency/Footer";
import { Hero } from "@/components/agency/Hero";
import { Benefits } from "@/components/agency/Benefits";
import { CustomServices } from "@/components/agency/CustomServices";
import { HowItWorks } from "@/components/agency/HowItWorks";
import { CtaBanner } from "@/components/agency/CtaBanner";
import { ContactSection } from "@/components/agency/ContactSection";
import type { SectionId } from "@/components/agency/types";

export default function Home() {
  const goSection = useCallback(
    (sectionId: SectionId) => {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    },
    []
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        onGoSection={goSection}
      />

      <main className="flex-1">
        <Hero onGoServices={() => goSection("servicos")} />
        <Benefits />
        <CustomServices />
        <HowItWorks />
        <CtaBanner />
        <ContactSection />
      </main>

      <Footer onGoSection={goSection} />
    </div>
  );
}
