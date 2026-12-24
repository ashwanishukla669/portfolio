import Image from "next/image";
import { FiArrowDown, FiDownload } from "react-icons/fi";
import { ButtonLink } from "../ui/Button";
import { JOB_TITLE, YEARS_EXPERIENCE } from "../../data/profile";

// Real project screenshots the photo points at
const shots = [
  {
    src: "/portfolio/koalakingdom.jpg",
    className: "bottom-[50%] left-[56%] w-[62%] sm:left-[47%] sm:w-[46%] rotate-[5deg] lg:bottom-[52%] lg:left-[58%] lg:w-[66%]",
  },
  {
    src: "/portfolio/kg-cover.jpg",
    className: "bottom-[18%] left-[66%] w-[62%] sm:left-[54%] sm:w-[46%] -rotate-[4deg] lg:bottom-[24%] lg:left-[68%] lg:w-[66%]",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-[72px] overflow-hidden bg-accent text-ink"
    >
      <div className="container-page grid lg:min-h-[min(720px,calc(100svh-72px))] lg:grid-cols-2 lg:gap-6">
        <div className="self-center pt-10 lg:py-16">
          <p className="anim-fade-up mb-5 text-lg font-semibold">
            Ashwani Shukla, {JOB_TITLE}
          </p>

          <h1 className="anim-fade-up mb-6 text-[42px] font-extrabold leading-[1.02] tracking-[-0.02em] [word-spacing:0.06em] [--delay:80ms] sm:text-[60px] xl:text-[72px]">
            I build websites and online stores that work on every screen.
          </h1>

          <p className="anim-fade-up mb-8 max-w-[520px] text-lg leading-8 [--delay:160ms]">
            {YEARS_EXPERIENCE} years of WordPress, Shopify and WooCommerce, plus
            React.js and Next.js frontends. I am open to full-time roles.
          </p>

          <div className="anim-fade-up flex flex-col gap-3 [--delay:240ms] sm:flex-row">
            <ButtonLink href="/#work">
              See my projects
              <FiArrowDown size={19} aria-hidden="true" />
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

        {/* The photo stands in front and points at the project screenshots */}
        <div className="relative mt-10 h-[360px] sm:h-[480px] lg:mt-0 lg:h-auto">
          {shots.map((shot) => (
            <div
              key={shot.src}
              aria-hidden="true"
              className={`absolute aspect-[5/4] overflow-hidden rounded-xl border-4 border-white ${shot.className}`}
            >
              <Image
                src={shot.src}
                alt=""
                fill
                priority
                sizes="(max-width: 1023px) 62vw, 460px"
                className="object-cover object-top"
              />
            </div>
          ))}
          <Image
            src="/ashwani-cutout.webp"
            alt="Ashwani Shukla pointing at two finished websites"
            width={445}
            height={510}
            priority
            sizes="(max-width: 1023px) 420px, 480px"
            className="absolute bottom-0 left-[-6%] h-full w-auto max-w-none lg:left-[-2%] lg:h-[min(540px,86%)]"
          />
        </div>
      </div>
    </section>
  );
}
