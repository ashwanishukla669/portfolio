import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle, FiMapPin } from "react-icons/fi";
import { YEARS_EXPERIENCE } from "../../data/profile";
import { Reveal } from "../ui/Reveal";

const roles = [
  "Senior Front-End Engineer",
  "React.js / Next.js Developer",
  "WordPress & Shopify Developer",
];

export const LookingFor = () => {
  return (
    <section className="relative py-10 sm:py-12 lg:py-14">
      <Reveal className="max-w-[850px]">
        {/* Section Label */}
        <div className="mb-4 flex items-center gap-3">
          <span className="h-0.5 w-8 bg-emerald-400" />

          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
            Currently Looking
          </span>
        </div>

        {/* Heading */}
        <h2 className="mb-5 text-[30px] font-bold leading-tight tracking-tight text-white sm:text-[36px]">
          Looking for My{" "}
          <span className="text-emerald-400">Next Role</span>
        </h2>

        {/* Description */}
        <p className="max-w-[800px] text-[15px] leading-7 text-gray-200 sm:text-[16px] sm:leading-8">
          I&apos;m currently looking for a full-time job where I can
          put my {YEARS_EXPERIENCE}{" "}years of web development
          experience to use. I&apos;m open to roles such as:
        </p>

        {/* Roles */}
        <ul className="mt-6 flex flex-wrap gap-3">
          {roles.map((role) => (
            <li
              key={role}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-gray-200"
            >
              <FiCheckCircle
                aria-hidden="true"
                className="shrink-0 text-emerald-400"
              />
              {role}
            </li>
          ))}
        </ul>

        {/* Location */}
        <p className="mt-6 inline-flex items-center gap-2 text-sm text-gray-400">
          <FiMapPin aria-hidden="true" size={16} />
          Based in Delhi NCR, India
        </p>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-[#020617] transition-colors duration-200 hover:bg-emerald-400"
          >
            Get in Touch
            <FiArrowUpRight size={18} />
          </Link>

          <a
            href="/pdf/resume.pdf"
            download="Ashwani_Shukla_Resume.pdf"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-gray-200 transition-colors duration-200 hover:text-emerald-400"
          >
            Download Resume
            <FiArrowUpRight size={17} />
          </a>
        </div>
      </Reveal>
    </section>
  );
};
