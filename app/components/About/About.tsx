import { SectionHeader } from "../ui/SectionHeader";
import { Reveal } from "../ui/Reveal";
import { CountUp } from "../ui/CountUp";
import { YEARS_EXPERIENCE } from "../../data/profile";

const stats = [
  { value: YEARS_EXPERIENCE, label: "Years of Experience" },
  { value: "150+", label: "Projects Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "10+", label: "Technologies" },
];

export const About = () => {
  return (
    <section
      id="about"
      className="relative scroll-mt-[70px] py-10 sm:py-12 lg:scroll-mt-0 lg:py-14"
    >
      <SectionHeader label="Introduction" title="About" accent="Me">
        <p className="max-w-[800px] text-[15px] leading-7 text-gray-200 sm:text-[16px] sm:leading-8">
          Senior Front-End Engineer with {YEARS_EXPERIENCE} years of hands-on
          experience delivering scalable, high-performance web applications
          for clients worldwide. Expert in React.js, Next.js, TypeScript,
          WordPress, and Shopify, with a deep focus on responsive design,
          SEO-first architecture, and pixel-perfect UI. I turn complex
          requirements into clean, fast, and intuitive digital products — on
          time, every time.
        </p>
      </SectionHeader>

      {/* Numbers */}
      <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal
            key={stat.label}
            delay={index * 90}
            className="flex flex-col-reverse border-l-2 border-emerald-500/40 pl-4"
          >
            <dt className="text-sm text-gray-400">{stat.label}</dt>
            <dd className="text-3xl font-bold text-white">
              <CountUp value={stat.value} />
            </dd>
          </Reveal>
        ))}
      </dl>

      {/* Education and languages */}
      <Reveal className="mt-9 grid gap-5 sm:grid-cols-2">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-gray-400">
            Education
          </p>
          <p className="text-[15px] leading-7 text-gray-200">
            Bachelor of Arts (BA), University of Delhi
          </p>
        </div>

        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-gray-400">
            Languages
          </p>
          <p className="text-[15px] leading-7 text-gray-200">
            English (Professional), Hindi (Native)
          </p>
        </div>
      </Reveal>
    </section>
  );
};
