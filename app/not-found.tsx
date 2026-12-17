import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SITE } from "@/data/site";

export default function NotFound() {
  return (
    <section className="bg-black py-28">
      <div className="max-w-xl mx-auto px-4 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 text-4xl font-extrabold text-white">
          This page does not exist.
        </h1>
        <p className="mt-4 text-base text-gray-400">
          Explore The Nigerian Business Growth Blueprint or return to the{" "}
          {SITE.brandName} home page.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/" variant="primary" size="md">
            <span>Go to Home</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/blueprint" variant="outline-gold" size="md">
            <span>{SITE.copy.secondaryCta}</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
