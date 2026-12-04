import Link from "next/link";
import { BrandMark } from "@/components/common/brand-mark";
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  GithubIcon,
  SOCIAL_LINKS,
} from "@/lib/data";
import { BRAND_NAME } from "@/lib/site";
import { getDictionary } from "@/lib/dictionaries";

interface FooterProps {
  lang: string;
}

export const Footer = async ({ lang }: FooterProps) => {
  const dictionary = await getDictionary(lang);
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: `/${lang}`, label: dictionary.nav.home },
    { href: `/${lang}#explore`, label: "Explore" },
    { href: `/${lang}/portfolio`, label: "Portfolio" },
    { href: `/${lang}/portfolio#contact`, label: dictionary.nav.getInTouch },
  ];

  const socialItems = [
    { name: "GitHub", url: GITHUB_URL, Icon: GithubIcon },
    ...SOCIAL_LINKS,
  ];

  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/50 overflow-hidden">
      <div className="container mx-auto pt-12 pb-20 md:pb-8 px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <Link
              href={`/${lang}`}
              className="flex items-center gap-2.5 font-bold text-xl font-headline"
            >
              <BrandMark className="h-7 w-7" />
              {BRAND_NAME}
            </Link>
            <p className="text-on-surface-variant max-w-sm">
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
                    className="text-on-surface-variant hover:text-primary transition-colors"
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
            <div className="flex flex-wrap items-center gap-4">
              {socialItems.map(({ name, url, Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="text-on-surface-variant hover:text-primary transition-colors"
                >
                  <Icon className="h-6 w-6" />
                </a>
              ))}
            </div>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-block text-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="watermark-wordmark mt-12 select-none text-center font-headline font-bold tracking-[-0.04em] text-[clamp(2.5rem,12vw,10rem)] leading-[0.9] whitespace-nowrap"
        >
          {BRAND_NAME}
        </div>

        <div className="mt-8 border-t border-outline-variant/50 pt-6 pb-[env(safe-area-inset-bottom)] text-center text-on-surface-variant text-sm">
          <p>
            &copy; {currentYear} {BRAND_NAME}. {dictionary.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};
