import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { PendingLinkIcon } from "@/components/common/pending-link-icon";

const PROOF_METRICS = [
  { index: "01", value: "5+", label: "Years shipping production software" },
  { index: "02", value: "40+", label: "Projects & systems delivered" },
  {
    index: "03",
    value: "GrowencyAI · iBuild3",
    label: "Co-founder & lead engineering roles",
  },
];

export const HubProof = () => {
  return (
    <section className="py-16 md:py-24 border-t border-outline-variant/60">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <div className="rounded-2xl border border-outline-variant/70 bg-card p-6 sm:p-8 md:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-label-mono text-label-mono text-primary uppercase tracking-widest">
                Proof of Work
              </p>
              <h2 className="font-headline-md text-headline-md md:font-headline-xl md:text-headline-xl text-on-surface">
                Want the engineering track record?
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-[56ch]">
                The full portfolio covers client systems, AI agent workflows,
                multimodal document pipelines, security-minded architecture, and
                how to reach me for custom builds.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <Link
                  href="/portfolio"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-primary-container px-6 py-3 text-sm font-medium text-on-primary-container transition-colors hover:bg-primary hover:text-on-primary"
                >
                  Open Portfolio
                  <PendingLinkIcon>
                    <ArrowRight className="h-4 w-4" />
                  </PendingLinkIcon>
                </Link>
                <Link
                  href="/portfolio#contact"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-outline-variant px-5 py-3 text-sm font-medium text-on-surface transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <PendingLinkIcon>
                    <Mail className="h-4 w-4" />
                  </PendingLinkIcon>
                  Get in touch
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-3">
              {PROOF_METRICS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-outline-variant/60 bg-surface-container-low px-5 py-4"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="font-headline text-xl font-semibold text-on-surface">
                      {item.value}
                    </div>
                    <span className="font-label-mono text-[11px] text-on-surface-variant">
                      {item.index}
                    </span>
                  </div>
                  <div className="text-sm text-on-surface-variant mt-0.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
