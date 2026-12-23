import type { AnchorHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

const base =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border px-6 text-[15px] font-semibold transition-colors duration-200";

const variants = {
  primary:
    "border-primary bg-primary text-white hover:border-primary-dark hover:bg-primary-dark",
  secondary:
    "border-primary bg-white text-primary hover:border-primary-dark hover:text-primary-dark",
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
