import type { ReactNode } from "react";

// Gray band at the top of the Projects and Contact pages.
export const PageHeader = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <section className="bg-accent text-ink">
    <div className="container-page grid gap-6 pb-14 pt-10 lg:grid-cols-2 lg:items-end lg:gap-16 lg:pb-20 lg:pt-16">
      <h1 className="anim-fade-up text-[42px] font-bold leading-none tracking-tight sm:text-[56px] lg:text-[72px]">
        {title}
      </h1>
      <div className="anim-fade-up max-w-[560px] text-[17px] leading-7 [--delay:100ms]">
        {children}
      </div>
    </div>
  </section>
);
