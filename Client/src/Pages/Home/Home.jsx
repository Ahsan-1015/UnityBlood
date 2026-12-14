import { lazy, Suspense } from "react";
import Header from "./Header";
import FeaturedSection from "./FeaturedSection";

// Lazy load below-the-fold sections for better mobile performance
const UrgentNeedsSection = lazy(() => import("./UrgentNeedsSection"));
const HowItWorksSection = lazy(() => import("./HowItWorksSection"));
const Testimonials = lazy(() => import("./Testimonials"));
const ImpactSection = lazy(() => import("./ImpactSection"));
const PartnersSupporters = lazy(() => import("./PartnersSupporters"));
const FAQ = lazy(() => import("./FAQ"));
const Volunteer = lazy(() => import("./Volunteer"));
const ContactUs = lazy(() => import("./ContactUs"));

const SectionFallback = () => (
  <div className="py-20 text-center text-sm text-slate-400 animate-pulse">
    Loading section...
  </div>
);

export default function Home() {
  return (
    <main className="bg-white dark:bg-slate-950 transition-colors duration-300 w-full overflow-x-hidden">
      {/* Above the fold - Instant Load */}
      <Header />
      <FeaturedSection />

      {/* Below the fold - Lazy Loaded */}
      <Suspense fallback={<SectionFallback />}>
        <UrgentNeedsSection />
        <HowItWorksSection />
        <Testimonials />
        <ImpactSection />
        <PartnersSupporters />
        <FAQ />
        <Volunteer />
        <ContactUs />
      </Suspense>
    </main>
  );
}
