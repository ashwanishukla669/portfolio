"use client";

import Image from "next/image";
import { SocialIcons } from "./ui/SocialIcons";
import { FaFileAlt, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { FC } from "react";
import { HOME_SECTION_IDS, NAV_ITEMS, NavItem } from "./ui/navigation";
import Link from "next/link";
import { YEARS_EXPERIENCE } from "../data/profile";

type Props = {
  closeDrawer?: () => void;
};

export const Sidebar: FC<Props> = ({ closeDrawer }) => {
  const pathName = usePathname();
  const [activeSection, setActiveSection] = useState("home");

  // On the home page, highlight the menu item of the section the visitor is reading.
  useEffect(() => {
    if (pathName !== "/") return;

    const sections = HOME_SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((element): element is HTMLElement => element !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathName]);

  return (
    <aside className="sticky top-0 flex min-h-0 w-full flex-1 flex-col overflow-y-auto bg-[#020617] px-6 py-7 custom-scrollbar lg:[@media(max-height:820px)]:py-4 lg:h-screen lg:w-[280px] lg:flex-none">
      {/* Profile Section */}
      <div className="flex flex-col items-center text-center">

        {/* Name */}
        <Link
          href="/"
          onClick={closeDrawer}
          className="-mt-2 mb-4 py-2 text-2xl font-semibold tracking-tight text-white transition-colors hover:text-emerald-400"
        >
          Ashwani Shukla
        </Link>

        {/* Profile Picture */}
        <div className="group relative mb-5">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-emerald-400/50 to-cyan-500/20 opacity-60 blur-md transition-opacity duration-300 group-hover:opacity-100" />

          <Image
            src="/profile-photo.webp"
            width={120}
            height={120}
            alt="Ashwani Shukla - Senior Front-End Engineer"
            className="relative h-[120px] w-[120px] rounded-full border-[3px] border-white/80 object-cover shadow-xl transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Professional Title */}
        <p className="mb-2 text-base font-semibold leading-snug text-white">
          Senior Front-End Engineer
          <span className="block text-sm text-emerald-400">
            WordPress & Shopify Specialist
          </span>
        </p>

        {/* Short Description */}
        <p className="mb-5 max-w-[230px] text-xs leading-5 text-gray-400">
          {YEARS_EXPERIENCE} Years in Web Development
          <span className="mt-1 block">
            React.js | Next.js | TypeScript
          </span>
        </p>

        {/* Social Icons */}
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

        {/* Divider */}
        <div className="my-6 h-px w-full bg-gray-800/70 lg:[@media(max-height:820px)]:my-4" />

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="w-full space-y-2"
        >
          {NAV_ITEMS.map((item: NavItem) => {
            const isActive = item.section
              ? pathName === "/" && activeSection === item.section
              : pathName === item.href ||
                pathName.startsWith(`${item.href}/`);

            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                target={item.target}
                onClick={closeDrawer}
                aria-current={isActive ? "page" : undefined}
                className={`group flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 lg:[@media(max-height:820px)]:py-2 ${
                  isActive
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "text-gray-300 hover:bg-white/5 hover:text-emerald-400"
                }`}
              >
                <Icon
                  size={16}
                  className="shrink-0"
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Resume Button */}
        <div className="mt-6 w-full lg:[@media(max-height:820px)]:mt-4">
          <a
            href="/pdf/resume.pdf"
            download="Ashwani_Shukla_Resume.pdf"
            onClick={closeDrawer}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-500 px-4 py-2 font-semibold text-white transition-all duration-500 hover:scale-105 hover:bg-emerald-400"
          >
            <FaFileAlt size={16} />
            Download Resume
          </a>
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="mt-auto pt-8 text-center lg:[@media(max-height:820px)]:pt-3">
        <div className="border-t border-gray-800/70 pt-5 lg:[@media(max-height:820px)]:pt-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Ashwani Shukla
          </p>
        </div>
      </div>
    </aside>
  );
};
