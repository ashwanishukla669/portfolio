import type { ReactNode } from "react";

const tones = {
  white: "bg-white text-ink",
  soft: "bg-soft text-ink",
  accent: "bg-accent text-ink",
  ink: "bg-ink text-white",
};

type Props = {
  id?: string;
  /** Background colour of the band. */
  tone?: keyof typeof tones;
  children: ReactNode;
};

// Full-width colour band with the shared page width and spacing inside.
export const Section = ({ id, tone = "white", children }: Props) => (
  <section
    id={id}
    className={`scroll-mt-[72px] py-16 md:py-20 lg:py-28 ${tones[tone]}`}
  >
    <div className="container-page">{children}</div>
  </section>
);
