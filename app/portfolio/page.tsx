import PortfolioCards from "../components/Portfolio/PortfolioCards";
import { PageHeader } from "../components/ui/PageHeader";
import { Section } from "../components/ui/Section";

export default function PortfolioPage() {
  return (
    <>
      <PageHeader title="Projects">
        <p>
          WordPress websites, Shopify stores and React.js / Next.js frontends I
          have worked on. Select a project to open the live website.
        </p>
      </PageHeader>
      <Section>
        <PortfolioCards />
      </Section>
    </>
  );
}
