"use client";

import { useCallback, useState } from "react";
import { Header } from "@/components/agency/Header";
import { Footer } from "@/components/agency/Footer";
import { Hero } from "@/components/agency/Hero";
import { Benefits } from "@/components/agency/Benefits";
import { CustomServices } from "@/components/agency/CustomServices";
import { HowItWorks } from "@/components/agency/HowItWorks";
import { CtaBanner } from "@/components/agency/CtaBanner";
import { ContactSection } from "@/components/agency/ContactSection";
import { QuoteRequestDialog } from "@/components/agency/QuoteRequestDialog";
import type { SectionId } from "@/components/agency/types";

export default function Home() {
  const [quoteDialogOpen, setQuoteDialogOpen] = useState(false);
  const [initialQuoteService, setInitialQuoteService] = useState("");
  const [quoteDialogInstance, setQuoteDialogInstance] = useState(0);

  const goSection = useCallback(
    (sectionId: SectionId) => {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    },
    []
  );

  const openQuoteDialog = useCallback((serviceName = "") => {
    setInitialQuoteService(serviceName);
    setQuoteDialogInstance((instance) => instance + 1);
    setQuoteDialogOpen(true);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        onGoSection={goSection}
        onRequestQuote={openQuoteDialog}
      />

      <main className="flex-1">
        <Hero
          onGoServices={() => goSection("servicos")}
          onRequestQuote={openQuoteDialog}
        />
        <Benefits />
        <CustomServices onRequestQuote={openQuoteDialog} />
        <HowItWorks />
        <CtaBanner onRequestQuote={openQuoteDialog} />
        <ContactSection onRequestQuote={() => openQuoteDialog()} />
      </main>

      <Footer
        onGoSection={goSection}
        onRequestQuote={openQuoteDialog}
      />
      <QuoteRequestDialog
        key={quoteDialogInstance}
        open={quoteDialogOpen}
        initialServiceName={initialQuoteService}
        onOpenChange={setQuoteDialogOpen}
      />
    </div>
  );
}
