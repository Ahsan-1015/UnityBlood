import ContactUs from "./ContactUs";
import FAQ from "./FAQ";
import FeaturedSection from "./FeaturedSection";
import Header from "./Header";
import PartnersSupporters from "./PartnersSupporters";
import Testimonials from "./Testimonials";
import Volunteer from "./Volunteer";
import UrgentNeedsSection from "./UrgentNeedsSection";
import HowItWorksSection from "./HowItWorksSection";
import ImpactSection from "./ImpactSection";

export default function Home() {
  return (
    <div className="bg-white dark:bg-slate-950 transition-colors duration-300">
      <Header />
      <FeaturedSection />
      <UrgentNeedsSection />
      <HowItWorksSection />
      <Testimonials />
      <ImpactSection />
      <PartnersSupporters />
      <FAQ />
      <Volunteer />
      <ContactUs />
    </div>
  );
}
