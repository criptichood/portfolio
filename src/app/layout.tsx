import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "@/app/globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { MotionProvider } from "@/components/motion/motion-provider";
import { ScrollToTop } from "@/components/common/scroll-to-top";
import { ChatbotWidget } from "@/components/chatbot/chatbot-widget";
import { getDictionary } from "@/lib/dictionaries";
import { baseFontVariables } from "@/lib/fonts";
import { CONTACT_EMAIL, GITHUB_URL, TELEGRAM_URL } from "@/lib/data";
import {
  BRAND_NAME,
  OG_IMAGE,
  SEO_KEYWORDS,
  SITE_URL,
  siteUrl,
} from "@/lib/site";

const dictionary = getDictionary();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: dictionary.metadata.title,
    template: `%s | ${BRAND_NAME}`,
  },
  description: dictionary.metadata.description,
  applicationName: BRAND_NAME,
  authors: [{ name: BRAND_NAME, url: SITE_URL }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  keywords: SEO_KEYWORDS,
  category: "technology",
  alternates: {
    canonical: siteUrl("/"),
  },
  openGraph: {
    type: "website",
    siteName: BRAND_NAME,
    locale: "en",
    url: siteUrl("/"),
    title: dictionary.metadata.title,
    description: dictionary.metadata.description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: dictionary.metadata.title,
    description: dictionary.metadata.description,
    site: "@CripticHood",
    creator: "@CripticHood",
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f5" },
    { media: "(prefers-color-scheme: dark)", color: "#131516" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerList = await headers();
  const nonce = headerList.get("x-nonce") ?? undefined;

  return (
    <html
      lang="en"
      dir="ltr"
      className={`!scroll-smooth ${baseFontVariables}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||((!t||t==='system')&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;if(d){r.classList.add('dark');r.style.colorScheme='dark';}else{r.classList.remove('dark');r.style.colorScheme='light';}}catch(e){}})();",
          }}
        />
        <script
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "@id": `${SITE_URL}/#person`,
              name: BRAND_NAME,
              alternateName: "Emmanuel Galadima",
              jobTitle: "Software Engineer, Applied AI",
              description:
                "Software engineer building practical AI and web tools for everyday work.",
              url: SITE_URL,
              image: OG_IMAGE.url,
              email: CONTACT_EMAIL,
              worksFor: [
                {
                  "@type": "Organization",
                  name: "GrowencyAI",
                  url: "https://growency.ai/",
                },
                {
                  "@type": "Organization",
                  name: "iBuild3",
                  url: "https://app.ibuild3.com/",
                },
              ],
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Kebbi State University of Science and Technology, Aliero",
              },
              knowsAbout: [
                "Software engineering",
                "Applied AI",
                "AI agents and MCP tools",
                "Product engineering",
                "Application security",
                "Desktop software",
                "Web3",
              ],
              sameAs: [
                GITHUB_URL,
                "https://www.linkedin.com/in/emmanuel-g-3b7483bb/",
                "https://twitter.com/CripticHood",
                TELEGRAM_URL,
                "https://linktr.ee/CripticHood",
              ],
            }),
          }}
        />
        <script
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: SITE_URL,
              name: BRAND_NAME,
              description:
                "Software engineer building practical AI and web tools.",
              publisher: { "@id": `${SITE_URL}/#person` },
            }),
          }}
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary-container focus:px-4 focus:py-2 focus:text-sm focus:text-on-primary-container"
            >
              Skip to content
            </a>
            <Header dictionary={dictionary.nav} />
            <main id="main-content" className="overflow-x-hidden">
              {children}
            </main>
            <Footer />
            <Toaster />
            <div className="fixed bottom-20 end-3 sm:bottom-24 sm:end-4 z-40">
              <ScrollToTop />
            </div>
            <ChatbotWidget dictionary={dictionary.chatbot} />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
