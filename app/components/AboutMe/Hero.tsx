import Image from "next/image";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { ButtonLink } from "../ui/Button";
import { JOB_TITLE, LOCATION, YEARS_EXPERIENCE } from "../../data/profile";

const facts = [
  { value: YEARS_EXPERIENCE, label: "years of experience" },
  { value: "50+", label: "projects delivered" },
  { value: "OMLogic", label: "current company" },
  { value: "Delhi", label: LOCATION },
];

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-[72px] overflow-hidden bg-accent">
      <div className="container-page grid lg:grid-cols-12 lg:gap-8">
        {/* The photo points at the headline, so it sits on its left on desktop */}
        <div className="relative order-2 mx-auto mt-8 w-full max-w-[400px] self-end lg:order-1 lg:col-span-5 lg:mt-6 lg:max-w-[500px]">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 aspect-square translate-y-[18%] rounded-full bg-accent-deep"
          />
          <Image
            src="/ashwani-cutout.webp"
            alt="Ashwani Shukla"
            width={445}
            height={510}
            priority
            sizes="(max-width: 1023px) 400px, 500px"
            className="relative block h-auto w-full"
          />
        </div>

        <div className="order-1 self-center pt-10 lg:order-2 lg:col-span-7 lg:py-16 lg:pl-6">
          <p className="anim-fade-up mb-5 text-lg font-semibold">
            Ashwani Shukla, {JOB_TITLE}
          </p>

          <h1 className="anim-fade-up mb-6 text-[42px] font-bold leading-[1.02] tracking-tight [--delay:80ms] sm:text-[60px] xl:text-[76px]">
            I build websites and online stores that work on every screen.
          </h1>

          <p className="anim-fade-up mb-8 max-w-[560px] text-lg leading-8 [--delay:160ms]">
            WordPress, Shopify and WooCommerce sites, plus React.js and Next.js
            frontends. I am open to full-time roles.
          </p>

          <div className="anim-fade-up flex flex-col gap-3 [--delay:240ms] sm:flex-row">
            <ButtonLink href="/portfolio">
              See my projects
              <FiArrowRight size={19} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href="/pdf/resume.pdf"
              download="Ashwani_Shukla_Resume.pdf"
              variant="secondary"
            >
              <FiDownload size={18} aria-hidden="true" />
              Download resume
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="relative bg-ink text-white">
        <dl className="container-page grid grid-cols-2 gap-x-6 gap-y-7 py-8 lg:grid-cols-4 lg:py-10">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-[15px] text-white/75">{fact.label}</dt>
              <dd className="font-heading text-[30px] font-bold leading-none text-accent lg:text-[40px]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
