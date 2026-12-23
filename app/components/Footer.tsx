import { FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { SocialIcons } from "./ui/SocialIcons";
import {
  EMAIL,
  JOB_TITLE,
  LOCATION,
  PHONE_DISPLAY,
  PHONE_LINK,
} from "../data/profile";

const linkClass =
  "inline-flex min-h-[44px] items-center whitespace-nowrap text-[15px] text-slate-300 transition-colors duration-200 hover:text-white";

export const Footer = () => {
  return (
    <footer className="bg-ink text-white">
      <div className="container-page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-heading text-lg font-bold">Ashwani Shukla</p>
          <p className="mt-1 text-[15px] text-slate-300">
            {JOB_TITLE}, {LOCATION}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:gap-8">
          <a href={PHONE_LINK} className={linkClass}>
            {PHONE_DISPLAY}
          </a>
          <a href={`mailto:${EMAIL}`} className={linkClass}>
            {EMAIL}
          </a>
        </div>

        <SocialIcons
          items={[
            {
              icon: FaLinkedinIn,
              target: "_blank",
              href: "https://www.linkedin.com/in/shuklaashwani/",
              label: "LinkedIn",
            },
            {
              icon: FaYoutube,
              target: "_blank",
              href: "https://www.youtube.com/@TechAshwaniShukla/",
              label: "YouTube",
            },
          ]}
        />
      </div>

      <div className="border-t border-white/10">
        <p className="container-page py-5 text-sm text-slate-400">
          © {new Date().getFullYear()} Ashwani Shukla
        </p>
      </div>
    </footer>
  );
};
