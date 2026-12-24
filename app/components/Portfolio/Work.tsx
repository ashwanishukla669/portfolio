import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import PortfolioCards from "./PortfolioCards";

export const Work = () => (
  <Section id="work">
    <SectionHeader title="Websites I have worked on">
      <p>
        Shopify stores, WordPress websites and React.js / Next.js frontends.
        Select a project to open the live website.
      </p>
    </SectionHeader>
    <PortfolioCards />
  </Section>
);
