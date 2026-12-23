
"use client";

type Props = {
  active: string;
  setActive: (value: string) => void;
};

const tabs = [
  { value: "all", label: "All Projects" },
  { value: "react", label: "React / Next.js" },
  { value: "shopify", label: "Shopify" },
  { value: "wordPress", label: "WordPress" },
  { value: "static", label: "Static Websites" },
];

export const PortfolioTabs = ({
  active,
  setActive,
}: Props) => {
  return (
    <div
      role="group"
      aria-label="Filter portfolio projects"
      className="mb-8 flex flex-wrap items-center justify-start gap-3"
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
              rounded-lg border px-5 min-h-[44px]
              text-[13px] font-semibold
              transition-colors duration-200
              sm:text-[14px]
              ${
                isActive
                  ? "border-primary bg-primary text-white"
                  : "border-line bg-white text-ink hover:border-primary hover:text-primary"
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
