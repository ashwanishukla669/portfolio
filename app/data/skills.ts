type SkillGroup = {
  title: string;
  /** Optional short line shown under the title (e.g. "currently learning"). */
  note?: string;
  items: string[];
};

// Grouped to match the resume. Only list tools you are comfortable discussing in an interview.
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript ES6+",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Styling",
    items: ["Tailwind CSS", "Bootstrap 5", "SASS", "jQuery"],
  },
  {
    title: "CMS & E-commerce",
    items: [
      "WordPress",
      "Elementor",
      "WooCommerce",
      "Shopify",
      "Liquid",
      "Magento",
      "OpenCart",
    ],
  },
  {
    title: "Backend (Basic Knowledge)",
    note: "Learning, no work experience yet.",
    items: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "Design",
    items: ["Photoshop", "Figma", "PSD to HTML", "Responsive Design"],
  },
  {
    title: "DevOps & Tools",
    items: ["Git", "GitHub", "Vercel", "VS Code", "cPanel"],
  },
  {
    title: "SEO & Performance",
    items: [
      "Core Web Vitals",
      "SEO Architecture",
      "Performance Optimization",
    ],
  },
  {
    title: "AI Tools",
    items: ["Claude AI", "AI-Assisted Development"],
  },
];
