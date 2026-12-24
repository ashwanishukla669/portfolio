
"use client";

type Props = {
  active: string;
  setActive: (value: string) => void;
};

const tabs = [
  { value: "all", label: "All" },
  { value: "react", label: "React / Next.js" },
  { value: "shopify", label: "Shopify" },
  { value: "wordPress", label: "WordPress" },
  { value: "static", label: "HTML / CSS / JS" },
];

export const PortfolioTabs = ({
  active,
  setActive,
}: Props) => {
  return (
    <div
      role="group"
      aria-label="Filter portfolio projects"
      className="mb-10 flex flex-wrap gap-2.5 lg:mb-14"
    >
      {tabs.map((tab) => {
        const isActive = active === tab.value;

        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => setActive(tab.value)}
            aria-pressed={isActive}
            className={`
              rounded-full border-2 px-5 min-h-[44px]
              text-[15px] font-semibold
              transition-colors duration-200
              ${
                isActive
                  ? "border-ink bg-ink text-white"
                  : "border-line text-ink hover:border-ink"
              }
            `}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
