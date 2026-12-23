import type { ReactNode } from "react";

type Props = {
  id?: string;
  /** Light grey background, used on every second section. */
  alt?: boolean;
  children: ReactNode;
};

// Full-width band with the shared page width and spacing inside.
export const Section = ({ id, alt = false, children }: Props) => (
  <section
    id={id}
    className={`scroll-mt-[72px] py-10 md:py-[60px] lg:py-20 ${
      alt ? "border-y border-line bg-alt" : "bg-white"
    }`}
  >
    <div className="container-page">{children}</div>
  </section>
);
