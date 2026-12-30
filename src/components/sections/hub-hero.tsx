import Link from "next/link";
import { ArrowDown, ArrowRight, ChevronDown } from "lucide-react";
import { PendingLinkIcon } from "@/components/common/pending-link-icon";
import { HubHeroAmbient } from "@/components/sections/hub-hero-ambient";

export const HubHero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[84svh] lg:min-h-[82svh] flex flex-col justify-between border-b border-outline-variant/60 pt-[calc(6rem+env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] md:pt-28 md:pb-10 overflow-hidden"
    >
      <HubHeroAmbient />

      <div className="container mx-auto max-w-6xl px-4 md:px-6 flex-1 flex flex-col justify-center py-8 sm:py-10 md:py-14">
        <div className="max-w-3xl space-y-5 sm:space-y-6">
          <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-surface tracking-tight text-balance">
            Build AI tools that do the work.
          </h1>
          <p className="font-body-md text-body-md sm:font-body-lg sm:text-body-lg text-on-surface-variant max-w-[52ch]">
            Focused apps for real workflows, with more tools and guides on the way. Open one and get something done.
          </p>
          <div className="flex items-start gap-2.5 text-sm text-on-surface-variant">
            <span
              className="mt-1.5 inline-flex h-2 w-2 shrink-0 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            <p>
              <span className="mr-2 font-label-mono text-xs uppercase tracking-widest text-primary">
                Currently
              </span>
              Building GrowencyAI and open to engineering roles and collaborations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
            <a
              href="#explore"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-primary-container px-6 py-3 text-sm font-medium text-on-primary-container transition-colors hover:bg-primary hover:text-on-primary"
            >
              Explore
              <ArrowDown className="h-4 w-4" />
            </a>
            <Link
              href="/portfolio"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-outline-variant bg-surface-container-low/80 backdrop-blur-sm px-5 py-3 text-sm font-medium text-on-surface transition-colors hover:border-primary/50 hover:text-primary"
            >
              View Portfolio
              <PendingLinkIcon>
                <ArrowRight className="h-4 w-4" />
              </PendingLinkIcon>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 md:px-6 pt-4">
        <a
          href="#explore"
          className="inline-flex min-h-[44px] items-center gap-2 font-label-mono text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"
        >
          <span>Scroll to explore</span>
          <ChevronDown className="h-4 w-4 animate-gentle-nudge" />
        </a>
      </div>
    </section>
  );
};
