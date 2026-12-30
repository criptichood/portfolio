import { ArrowUpRight, Globe, MonitorOff, ShieldCheck, Usb, Video } from "lucide-react";
import { GITHUB_URL, GithubIcon } from "@/lib/data";
import type { Dictionary } from "@/types/dictionary";

const REPO_ICONS: Record<string, typeof Usb> = {
  USBMode: Usb,
  LazyScreenRecorder: Video,
  DisplayControl: MonitorOff,
  "Ingall Firewall": ShieldCheck,
  Portfolio: Globe,
};

export const HubOpenSource = ({
  dictionary,
}: {
  dictionary: Dictionary["github"];
}) => {
  const repos = dictionary.repos.filter((repo) => repo.name !== "Portfolio");

  return (
    <section
      id="open-source"
      className="py-16 md:py-24 border-t border-outline-variant/60"
    >
      <div className="container mx-auto max-w-6xl px-4 md:px-6 space-y-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between border-b border-outline-variant/60 pb-5">
          <h2 className="font-headline-xl text-headline-md md:text-headline-xl text-on-surface">
            {dictionary.title}
          </h2>
          <span className="font-label-mono text-xs uppercase tracking-widest text-on-surface-variant">
            {String(repos.length).padStart(2, "0")} repositories
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {repos.map((repo) => {
            const inProgress = repo.description
              .toLowerCase()
              .includes("in progress");
            const repoPath = repo.url.replace("https://github.com/", "");
            const Icon = REPO_ICONS[repo.name];

            return (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-outline-variant/70 bg-card p-5 sm:p-6 transition-colors hover:border-primary/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
                      {Icon ? (
                        <Icon className="h-4 w-4 text-primary" />
                      ) : (
                        <GithubIcon className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    {inProgress && (
                      <span className="rounded-full border border-outline-variant/70 bg-surface-container-low px-2.5 py-0.5 font-label-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
                        In progress
                      </span>
                    )}
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-on-surface-variant transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>

                <div className="mt-6 space-y-3">
                  <h3 className="font-headline text-xl font-semibold tracking-tight text-on-surface group-hover:text-primary transition-colors">
                    {repo.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-on-surface-variant">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-auto space-y-4 pt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {repo.topics?.map((topic: string) => (
                      <span
                        key={topic}
                        className="rounded-full border border-outline-variant/60 bg-surface-container/70 px-2.5 py-0.5 font-label-mono text-[11px] text-on-surface-variant"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 truncate border-t border-outline-variant/40 pt-4 font-label-mono text-[11px] text-on-surface-variant">
                    <GithubIcon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{repoPath}</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <div className="flex justify-center pt-2">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-outline-variant bg-surface-container-low/80 px-5 py-3 text-sm font-medium text-on-surface transition-colors hover:border-primary/50 hover:text-primary"
          >
            <GithubIcon className="h-4 w-4" />
            {dictionary.viewProfile}
          </a>
        </div>
      </div>
    </section>
  );
};
