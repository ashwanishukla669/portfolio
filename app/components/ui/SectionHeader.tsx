import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  label: string;
  title: string;
  accent: string;
  /** Use "h1" for the first heading of a page. */
  as?: "h1" | "h2";
  children?: ReactNode;
};

// Same heading pattern used by every section and page.
export const SectionHeader = ({
  label,
  title,
  accent,
  as: Heading = "h2",
  children,
}: Props) => {
  return (
    <Reveal className="mb-8 max-w-[800px] lg:mb-10">
      <p className="mb-3 text-sm font-semibold text-primary">{label}</p>

      <Heading className="mb-4 text-[28px] font-bold leading-tight tracking-tight text-ink sm:text-[36px]">
        {title} <span className="text-primary">{accent}</span>
      </Heading>

      {children && (
        <div className="text-base leading-7 text-muted">{children}</div>
      )}
    </Reveal>
  );
};
