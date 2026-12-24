import type { AnchorHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "lime";
};

const base =
  "inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border-2 px-7 text-base font-semibold transition-colors duration-200";

const variants = {
  primary: "border-ink bg-ink text-white hover:bg-transparent hover:text-ink",
  secondary: "border-ink text-ink hover:bg-ink hover:text-white",
  lime: "border-lime bg-lime text-ink hover:bg-transparent hover:text-lime",
};

// A link that looks like a button. Files (e.g. the resume) use a plain <a>.
export const ButtonLink = ({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}: Props) => {
  const classes = `${base} ${variants[variant]} ${className}`;

  return href.startsWith("/pdf/") ? (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  ) : (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
};
