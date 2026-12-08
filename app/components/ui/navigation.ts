import type { IconType } from "react-icons";

import {
  FaBriefcase,
  FaCode,
  FaFolderOpen,
  FaHome,
  FaUser,
} from "react-icons/fa";

import { RiContactsBook3Line } from "react-icons/ri";

export type NavItem = {
  label: string;
  href: string;
  icon: IconType;
  target?: string;
  // id of a section on the home page; the item highlights while that section is on screen
  section?: string;
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/",
    icon: FaHome,
    section: "home",
  },
  {
    label: "About",
    href: "/#about",
    icon: FaUser,
    section: "about",
  },
  {
    label: "Skills",
    href: "/#skills",
    icon: FaCode,
    section: "skills",
  },
  {
    label: "Experience",
    href: "/#experience",
    icon: FaBriefcase,
    section: "experience",
  },
  {
    label: "Projects",
    href: "/portfolio",
    icon: FaFolderOpen,
  },
  {
    label: "Contact",
    href: "/contact",
    icon: RiContactsBook3Line,
  },
];

export const HOME_SECTION_IDS = NAV_ITEMS.flatMap((item) =>
  item.section ? [item.section] : []
);
