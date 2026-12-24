"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import { HOME_SECTION_IDS, NAV_ITEMS, NavItem } from "./ui/navigation";
import { ButtonLink } from "./ui/Button";
import { JOB_TITLE } from "../data/profile";

export const Header = () => {
  const pathName = usePathname();
  const [activeSection, setActiveSection] = useState("home");
  const [open, setOpen] = useState(false);

  // On the home page, highlight the menu item of the section the visitor is reading.
  useEffect(() => {
    if (pathName !== "/") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    HOME_SECTION_IDS.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [pathName]);

  // While the menu is open: lock page scroll (on <html>), close on Escape,
  // and close if the screen grows to desktop width.
  useEffect(() => {
    if (!open) return;

    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);

    return () => {
      html.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  const isActive = (item: NavItem) =>
    pathName === "/" && activeSection === item.section;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white text-ink">
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Link href="/" onClick={() => setOpen(false)} className="py-1">
          <span className="block font-heading text-xl font-bold leading-6">
            Ashwani Shukla
          </span>
          <span className="block text-[13px] leading-5">
            {JOB_TITLE}
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={isActive(item) ? "location" : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3.5 text-[15px] font-medium decoration-accent decoration-[3px] underline-offset-8 hover:underline ${
                    isActive(item) ? "underline decoration-accent decoration-[3px] underline-offset-8" : ""
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <ButtonLink
            href="/pdf/resume.pdf"
            download="Ashwani_Shukla_Resume.pdf"
            className="!min-h-[44px] !px-5"
          >
            <FiDownload size={17} aria-hidden="true" />
            Resume
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-2 flex h-11 w-11 items-center justify-center text-ink lg:hidden"
        >
          {open ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </div>

      {/* Mobile and tablet menu: starts directly under the header */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-white lg:hidden"
        >
          <div className="container-page py-4">
            <ul className="mb-6">
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="border-b border-line">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item) ? "location" : undefined}
                    className={`flex min-h-[60px] items-center font-heading text-2xl font-bold ${
                      isActive(item) ? "underline decoration-accent decoration-[3px] underline-offset-8" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <ButtonLink
              href="/pdf/resume.pdf"
              download="Ashwani_Shukla_Resume.pdf"
              className="w-full"
            >
              <FiDownload size={18} aria-hidden="true" />
              Download resume
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
};
