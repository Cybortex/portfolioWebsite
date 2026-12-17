import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant =
  | "primary"
  | "outline-gold"
  | "outline-light"
  | "dark"
  | "outline-dark";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-gold text-black font-semibold border-2 border-gold hover:bg-gold-dark hover:border-gold-dark",
  "outline-gold":
    "bg-transparent text-gold font-semibold border-2 border-gold hover:bg-gold hover:text-black",
  "outline-light":
    "bg-transparent text-white font-semibold border-2 border-white hover:bg-white hover:text-black",
  dark:
    "bg-black text-white font-semibold border-2 border-black hover:bg-neutral-800 hover:border-neutral-800",
  "outline-dark":
    "bg-transparent text-black font-semibold border-2 border-black hover:bg-black hover:text-white",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs tracking-wide",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-sm sm:text-base",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: ButtonLinkProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-md transition-colors duration-200 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  const isExternalHttp =
    href.startsWith("https://") || href.startsWith("http://");
  const isDirectProtocol =
    href.startsWith("mailto:") || href.startsWith("tel:");

  if (isExternalHttp) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }

  if (isDirectProtocol) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
