import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  label: string;
  title: string;
  accent: string;
  children?: ReactNode;
};

// Same heading pattern used by every home-page section.
export const SectionHeader = ({ label, title, accent, children }: Props) => {
  return (
    <Reveal className="mb-9 max-w-[850px]">
      <div className="mb-4 flex items-center gap-3">
        <span className="h-0.5 w-8 bg-emerald-400" />

        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
          {label}
        </span>
      </div>

      <h2 className="mb-5 text-[30px] font-bold leading-tight tracking-tight text-white sm:text-[36px]">
        {title} <span className="text-emerald-400">{accent}</span>
      </h2>

      {children}
    </Reveal>
  );
};
