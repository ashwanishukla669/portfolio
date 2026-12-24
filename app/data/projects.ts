export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  category: "react" | "shopify" | "wordPress" | "static";
  link: string;
  technologies: string[];
};

// Same projects, order and descriptions as https://www.ashwanishukla.in/my-work/
// Cards are shown in this order.
export const projects: Project[] = [
  {
    id: 1,
    title: "Kapil Gupta",
    description:
      "Developed responsive user interfaces using React.js and Next.js, focusing on clean layouts, reusable components and responsive design. Worked with WordPress content integration and modern frontend development practices.",
    image: "/portfolio/kg-cover.jpg",
    category: "react",
    link: "https://www.kapilgupta.in/",
    technologies: ["React.js", "Next.js", "WordPress Integration", "Figma to Code"],
  },
  {
    id: 2,
    title: "WXM",
    description:
      "Developed responsive frontend interfaces using React.js and Next.js, with reusable UI components, interactive layouts, and structured page elements. Worked alongside backend development to ensure smooth frontend and backend integration.",
    image: "/portfolio/wxm.jpg",
    category: "react",
    link: "https://wxm.world/",
    technologies: ["React.js", "Next.js"],
  },
  {
    id: 3,
    title: "Koala Kingdom",
    description:
      "Developed a responsive Shopify eCommerce interface for an Australian souvenir and gifting brand. Worked with custom Shopify Liquid sections, product collections, and structured layouts to create a smooth and engaging shopping experience across devices.",
    image: "/portfolio/koalakingdom.jpg",
    category: "shopify",
    link: "https://www.koalakingdom.com.au/",
    technologies: ["Shopify", "Liquid", "eCommerce"],
  },
  {
    id: 4,
    title: "Kbir Wellness",
    description:
      "Developed a responsive Shopify eCommerce interface for KBIR Wellness, focusing on customized theme sections, product collections, and structured page layouts. Improved the browsing experience through clean design and consistent responsive layouts across desktop and mobile devices.",
    image: "/portfolio/kbir-wellness-cover.jpg",
    category: "shopify",
    link: "https://kbirwellness.com/",
    technologies: ["Shopify", "eCommerce"],
  },
  {
    id: 5,
    title: "IRC Engineering Services",
    description:
      "Developed a responsive WordPress corporate website using Elementor, with structured engineering service pages and customized page layouts. Focused on clean design, organized content presentation, and consistent user experience across desktop, tablet, and mobile devices.",
    image: "/portfolio/irc-engineering.jpg",
    category: "wordPress",
    link: "https://ircengg.com/",
    technologies: ["WordPress", "Elementor", "Claude AI"],
  },
  {
    id: 6,
    title: "Heal and Grow Wellness",
    description:
      "Developed a responsive WordPress website for a wellness and life coaching platform using Elementor. Created customized content sections, structured program pages, and clean layouts to provide an accessible and consistent browsing experience across desktop and mobile devices.",
    image: "/portfolio/healandgrowwellness.jpg",
    category: "wordPress",
    link: "https://healandgrowwellness.in/",
    technologies: ["WordPress", "Elementor"],
  },
  {
    id: 7,
    title: "Jewelry Store Insurance",
    description:
      "Developed a responsive insurance website for jewellery businesses using HTML, CSS, and JavaScript. Implemented structured coverage pages, clean interface layouts, and intuitive navigation to improve content accessibility and browsing experience across devices.",
    image: "/portfolio/jewelerystoreinsurance-cover.jpg",
    category: "static",
    link: "https://jewelerystoreinsurance.ca/",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 8,
    title: "Indian Reprographic Rights Organisation (IRRO)",
    description:
      "Developed responsive frontend interfaces for the Indian Reprographic Rights Organisation (IRRO) website using HTML, CSS, and JavaScript. Focused on structured content sections, clean layouts, and intuitive navigation to ensure a consistent user experience across desktop and mobile devices.",
    image: "/portfolio/irro.jpg",
    category: "static",
    link: "https://www.irro.org.in/",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
];
