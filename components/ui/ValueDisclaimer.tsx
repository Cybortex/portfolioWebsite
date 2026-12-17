import { SITE } from "@/data/site";

interface ValueDisclaimerProps {
  tone?: "dark" | "light";
  className?: string;
}

export function ValueDisclaimer({
  tone = "light",
  className = "",
}: ValueDisclaimerProps) {
  const color = tone === "dark" ? "text-neutral-400" : "text-neutral-600";
  return (
    <p className={`text-xs italic ${color} ${className}`}>
      * {SITE.copy.valueDisclaimer}
    </p>
  );
}
