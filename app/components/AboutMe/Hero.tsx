import Image from "next/image";
import { FiArrowRight, FiDownload, FiMapPin } from "react-icons/fi";
import { ButtonLink } from "../ui/Button";
import {
  JOB_TITLE,
  LOCATION,
  SPECIALITY,
  YEARS_EXPERIENCE,
} from "../../data/profile";

const skills = [
  "WordPress",
  "Shopify Liquid",
  "React.js",
  "Next.js",
  "Elementor",
  "WooCommerce",
  "HTML · CSS · JavaScript",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-[72px] bg-alt py-10 md:py-[60px] lg:py-20"
    >
      <div className="container-page grid items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-16">
        <div className="order-2 md:order-1 md:col-span-7">
          <p className="anim-fade-up mb-5 inline-flex items-center gap-2 text-sm font-semibold text-success">
            <span className="h-2 w-2 rounded-full bg-success" />
            Open to Full-Time Opportunities
          </p>

          <h1 className="anim-fade-up mb-3 text-[34px] font-bold leading-tight tracking-tight text-ink [--delay:80ms] sm:text-[40px] lg:text-[48px]">
            Hi, I&apos;m Ashwani Shukla
          </h1>

          <p className="anim-fade-up mb-5 font-heading text-lg font-semibold leading-snug text-primary [--delay:160ms] sm:text-[22px]">
            {JOB_TITLE}
            <span className="block text-ink">{SPECIALITY}</span>
          </p>

          <p className="anim-fade-up mb-6 max-w-xl text-base leading-7 text-muted [--delay:240ms]">
            I specialize in creating professional, responsive and SEO-friendly
            WordPress websites, Shopify stores and WooCommerce eCommerce
            solutions. I also work with modern frontend technologies like
            React.js and Next.js to develop user-friendly, high-performance
            websites with clean design and reliable functionality.
          </p>

          <ul className="anim-fade-up mb-8 flex flex-wrap gap-2 [--delay:320ms]">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink"
              >
                {skill}
              </li>
            ))}
          </ul>

          <div className="anim-fade-up flex flex-col gap-3 [--delay:400ms] sm:flex-row">
            <ButtonLink
              href="/pdf/resume.pdf"
              download="Ashwani_Shukla_Resume.pdf"
            >
              <FiDownload size={18} aria-hidden="true" />
              Download Resume
            </ButtonLink>

            <ButtonLink href="/portfolio" variant="secondary">
              View Projects
              <FiArrowRight size={18} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>

        {/* Photo with the facts a recruiter looks for first */}
        <div className="anim-fade-up order-1 mx-auto w-full max-w-[300px] [--delay:160ms] md:order-2 md:col-span-5 md:mr-0 md:max-w-[380px]">
          <div className="overflow-hidden rounded-xl border border-line bg-white shadow-sm">
            <div className="relative aspect-square md:aspect-[4/5]">
              <Image
                src="/profile-photo.webp"
                alt={`Ashwani Shukla - ${JOB_TITLE}`}
                fill
                priority
                sizes="(max-width: 767px) 300px, 380px"
                className="object-cover object-top"
              />
            </div>

            <div className="space-y-1 p-5 text-sm leading-6 text-muted">
              <p className="font-semibold text-ink">
                {YEARS_EXPERIENCE} Years of Experience
              </p>
              <p>Currently at OMLogic Consulting Pvt Ltd</p>
              <p className="flex items-center gap-2">
                <FiMapPin size={15} aria-hidden="true" />
                {LOCATION}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
