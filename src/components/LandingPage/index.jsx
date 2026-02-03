import React, { useEffect } from "react";
import "./index.css";
import HeroSection from "./HeroSection/HeroSection";
import FeaturesSection from "./FeaturesSection/FeaturesSection";
import SolutionsSection from "./SolutionsSection/SolutionsSection";
import HowItWorksSection from "./HowItWorksSection/HowItWorksSection";
import SecuritySection from "./SecuritySection/SecuritySection";
import PartnersSection from "./PartnersSection/PartnersSection";
import CTASection from "./CTASection/CTASection";
import FAQSection from "./FAQSection/FAQSection";

function LandingPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <SolutionsSection />
      <HowItWorksSection />
      <SecuritySection />
      <PartnersSection />
      <CTASection />
      <FAQSection />
    </>
  );
}
export default LandingPage;
