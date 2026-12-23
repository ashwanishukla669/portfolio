import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import PortfolioCards from "../components/Portfolio/PortfolioCards";
import { ButtonLink } from "../components/ui/Button";
import { Section } from "../components/ui/Section";
import { SectionHeader } from "../components/ui/SectionHeader";

export default function PortfolioPage() {
  return (
    <Section>
      <SectionHeader
        as="h1"
        label="My Work"
        title="My Development"
        accent="Experience"
      >
        <p>
          This web development portfolio showcases selected projects featuring
          WordPress websites, Shopify stores, WooCommerce solutions and modern
          frontend technologies like React.js and Next.js. The projects
          highlight my experience in building responsive layouts, clean
          interfaces and user-friendly web experiences.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact">
            Contact Me
            <FiArrowRight size={18} aria-hidden="true" />
          </ButtonLink>

          <ButtonLink
            href="/pdf/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
          >
            View My Resume
            <FiArrowUpRight size={18} aria-hidden="true" />
          </ButtonLink>
        </div>
      </SectionHeader>

      <PortfolioCards />
    </Section>
  );
}
