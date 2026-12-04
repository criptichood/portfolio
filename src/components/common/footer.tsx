import Link from "next/link";
import { BrandMark } from "@/components/common/brand-mark";
import { SOCIAL_LINKS, GithubIcon, GITHUB_URL, TELEGRAM_URL } from "@/lib/data";
import { BRAND_NAME } from "@/lib/site";
import { getDictionary } from "@/lib/dictionaries";

interface FooterProps {
  lang: string;
}

export const Footer = async ({ lang }: FooterProps) => {
  const dictionary = await getDictionary(lang);
  const currentYear = new Date().getFullYear();
  const githubUrl = GITHUB_URL;

  const quickLinks = [
    { href: `/${lang}`, label: dictionary.nav.home },
    { href: `/${lang}#explore`, label: "Explore" },
    { href: `/${lang}/portfolio`, label: "Portfolio" },
    { href: `/${lang}/portfolio#contact`, label: dictionary.nav.getInTouch },
  ];

  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/50 overflow-hidden">
      <div className="container mx-auto pt-12 pb-8 px-4 md:px-6 lg:ps-20">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <Link
              href={`/${lang}`}
              className="flex items-center gap-2.5 font-bold text-xl font-headline"
            >
              <BrandMark className="h-7 w-7" />
              {BRAND_NAME}
            </Link>
            <p className="text-muted-foreground max-w-sm">
              {dictionary.footer.tagline}
            </p>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold mb-4">
              {dictionary.footer.quickLinks}
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold mb-4">
              {dictionary.footer.connect}
            </h3>
            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map(({ name, url, Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Icon className="h-6 w-6" />
                </a>
              ))}
            </div>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block text-muted-foreground hover:text-primary transition-colors"
            >
              <span className="block text-sm font-medium text-on-surface">
                {dictionary.contact.details.telegramLabel}
              </span>
              <span className="text-sm">t.me/criptichood</span>
            </a>
            {githubUrl && (
              <Link
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <GithubIcon className="h-5 w-5" />
                github.com/criptichood
              </Link>
            )}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="watermark-wordmark mt-12 select-none text-center font-headline font-bold tracking-[-0.04em] text-[clamp(2.5rem,12vw,10rem)] leading-[0.9] whitespace-nowrap"
        >
          {BRAND_NAME}
        </div>

        <div className="mt-8 border-t border-outline-variant/50 pt-6 pb-[env(safe-area-inset-bottom)] text-center text-muted-foreground text-sm">
          <p>
            &copy; {currentYear} {BRAND_NAME}. {dictionary.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};
