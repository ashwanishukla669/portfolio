export type NavItem = {
  label: string;
  href: string;
  // id of the section; the item highlights while that section is on screen
  section: string;
};

// Same order as the sections in app/page.tsx
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#home", section: "home" },
  { label: "Projects", href: "/#work", section: "work" },
  { label: "Skills", href: "/#skills", section: "skills" },
  { label: "Experience", href: "/#experience", section: "experience" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Contact", href: "/#contact", section: "contact" },
];

export const HOME_SECTION_IDS = NAV_ITEMS.map((item) => item.section);
