import About from "../../features/landing/About";
import BusinessGrowth from "../../features/landing/BusinessGrowth";
import CallToAction from "../../features/landing/CallToAction";
import Contact from "../../features/landing/Contact";
import FAQ from "../../features/landing/FAQ";
import Hero from "../../features/landing/Hero";
import HowIWork from "../../features/landing/HowIWork";
import PortfolioPreview from "../../features/landing/PortfolioPreview";
import EnterpriseFeature from "../../features/landing/EnterpriseFeature";
import TrustedBy from "../../features/landing/TrustedBy";
import WhoIWorkWith from "../../features/landing/WhoIWorkWith";
import { Link } from "react-router";
import { JournalPreview } from "../journal/Journal";
import { useEffect } from "react";
import { useLocation } from "react-router";

const Landing = () => {
  const location = useLocation();
  useEffect(() => {
    const id = location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
  }, [location.hash, location.key]);
  return (
    <div className="doxa-marketing flex flex-col w-full overflow-x-hidden">
      <Hero />
      <BusinessGrowth />
      <EnterpriseFeature />
      <WhoIWorkWith />
      <PortfolioPreview />
      <About />
      <TrustedBy />
      <JournalPreview />
      <div className="doxa-section py-8 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4"><p className="text-stone-600">The January 2027 Growth Edition</p><Link to="/2027-business-growth" className="doxa-text-link">Explore the campaign ↗</Link></div>
      <HowIWork />
      <FAQ />
      <Contact />
      <CallToAction />
    </div>
  );
};
export default Landing;
