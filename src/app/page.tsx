"use client";

import React, { useState } from "react";
import { About } from "@/components/sections/about";
import { AuditContact } from "@/components/sections/audit-contact";
import { BeforeAfter } from "@/components/sections/before-after";
import { CaseStudies } from "@/components/sections/case-studies";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Navbar } from "@/components/sections/navbar";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import type { ServiceId } from "@/content/dictionaries";

export default function HomePage() {
  const [selectedService, setSelectedService] =
    useState<ServiceId>("ecommerce");

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <BeforeAfter />
        <Services onSelectService={setSelectedService} />
        <CaseStudies />
        <Process />
        <About />
        <AuditContact
          selectedService={selectedService}
          onChangeService={setSelectedService}
        />
      </main>
      <Footer />
    </div>
  );
}
