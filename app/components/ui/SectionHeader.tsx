import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  title: string;
  children?: ReactNode;
};

// Heading on the left, short introduction on the right.
export const SectionHeader = ({ title, children }: Props) => (
  <Reveal className="mb-10 grid gap-5 lg:mb-14 lg:grid-cols-2 lg:items-end lg:gap-16">
    <h2 className="text-[34px] font-bold leading-[1.05] tracking-tight sm:text-[44px] lg:text-[52px]">
      {title}
    </h2>
    {children && (
      <div className="max-w-[560px] text-[17px] leading-7 opacity-80">
        {children}
      </div>
    )}
  </Reveal>
);
