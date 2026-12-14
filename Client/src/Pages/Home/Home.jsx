import { lazy, Suspense } from "react";
import Header from "./Header";
import FeaturedSection from "./FeaturedSection";
import UrgentNeedsSection from "./UrgentNeedsSection";
import HowItWorksSection from "./HowItWorksSection";

// Lazy load below-the-fold sections to boost initial mobile performance
const Testimonials = lazy(() => import("./Testimonials"));
const ImpactSection = lazy(() => import("./ImpactSection"));
const PartnersSupporters = lazy(() => import("./PartnersSupporters"));
const FAQ = lazy(() => import("./FAQ"));
const Volunteer = lazy(() => import("./Volunteer"));
const ContactUs = lazy(() => import("./ContactUs"));

export default function Home() {
  return (
    <div className="bg-white dark:bg-slate-950 transition-colors duration-300">
      {/* Above the fold - Instant Load */}
      <Header />
      <FeaturedSection />
      <UrgentNeedsSection />
      <HowItWorksSection />

      {/* Below the fold - Lazy Loaded */}
      <Suspense fallback={<div className="py-20 text-center text-sm text-slate-400">Loading section...</div>}>
        <Testimonials />
        <ImpactSection />
        <PartnersSupporters />
        <FAQ />
        <Volunteer />
        <ContactUs />
      </Suspense>
    </div>
  );
}
