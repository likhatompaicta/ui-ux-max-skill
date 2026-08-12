import Hero from '../hero/Hero';
import SectorStrip from '../sections/SectorStrip';
import CompanyOverview from '../sections/CompanyOverview';
import Vision from '../sections/Vision';
import Portfolio from '../sections/Portfolio';
import Industries from '../sections/Industries';
import InvestmentPhilosophy from '../sections/InvestmentPhilosophy';
import OperatingSystem from '../sections/OperatingSystem';
import ResearchInsights from '../sections/ResearchInsights';
import Sustainability from '../sections/Sustainability';
import Leadership from '../sections/Leadership';
import Careers from '../sections/Careers';
import InvestorRelations from '../sections/InvestorRelations';
import Contact from '../sections/Contact';
import ClosingCallout from '../sections/ClosingCallout';

/**
 * Homepage composition. Section order is fixed by the information
 * architecture: Hero, Sector strip, Overview, Vision, Portfolio,
 * Industries, Philosophy, Operating System, Research, Sustainability,
 * Leadership, Careers, Investor Relations, Contact, Closing callout.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <SectorStrip />
      <CompanyOverview />
      <Vision />
      <Portfolio />
      <Industries />
      <InvestmentPhilosophy />
      <OperatingSystem />
      <ResearchInsights />
      <Sustainability />
      <Leadership />
      <Careers />
      <InvestorRelations />
      <Contact />
      <ClosingCallout />
    </>
  );
}
