export type NavItem = {
  label: string;
  href: string;
  // id of a section on the home page; the item highlights while that section is on screen
  section?: string;
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/",
    section: "home",
  },
  {
    label: "About",
    href: "/#about",
    section: "about",
  },
  {
    label: "Skills",
    href: "/#skills",
    section: "skills",
  },
  {
    label: "Experience",
    href: "/#experience",
    section: "experience",
  },
  {
    label: "Projects",
    href: "/portfolio",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const HOME_SECTION_IDS = NAV_ITEMS.flatMap((item) =>
  item.section ? [item.section] : []
);
