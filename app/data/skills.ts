type SkillGroup = {
  title: string;
  description: string;
  expertise: string;
  items: string[];
};

// Matches https://www.ashwanishukla.in/my-skills/
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend Development",
    description:
      "Experienced in converting Figma and PSD designs into responsive, interactive websites using HTML, CSS, and JavaScript. Also have hands-on experience building projects with React.js and Next.js.",
    expertise: "HTML/CSS – Advanced | React/Next.js",
    items: [
      "React.js & Next.js",
      "HTML5, CSS3 & JavaScript",
      "Responsive Web Design",
    ],
  },
  {
    title: "WordPress Development",
    description:
      "Experienced in building responsive, dynamic, and fully customizable WordPress websites using Elementor, ACF, and WooCommerce. Skilled in theme customization, custom layouts, and performance optimization.",
    expertise: "Advanced",
    items: [
      "Elementor & Theme Customization",
      "ACF & Dynamic Content",
      "WooCommerce Development",
    ],
  },
  {
    title: "Shopify Development",
    description:
      "Skilled in developing and customizing Shopify eCommerce stores using Liquid, HTML, CSS, and JavaScript. Experienced in building custom sections, product templates, and responsive shopping experiences.",
    expertise: "Advanced",
    items: [
      "Shopify Liquid Development",
      "Theme & Section Customization",
      "eCommerce Store Development",
    ],
  },
  {
    title: "AI-Assisted Development",
    description:
      "Experienced in using AI tools like Claude, ChatGPT, and Gemini to accelerate website development, generate custom code, and improve workflows. Skilled in combining AI with WordPress, Shopify, and frontend technologies.",
    expertise: "Practical Experience",
    items: [
      "Claude AI & ChatGPT",
      "AI-Assisted WordPress & Shopify",
      "AI-Powered Coding Workflows",
    ],
  },
];
