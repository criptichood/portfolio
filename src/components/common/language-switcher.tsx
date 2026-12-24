"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Globe, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface LanguageOption {
  code: string;
  name: string;
  dir: "ltr" | "rtl";
}

const LANGUAGES: readonly LanguageOption[] = [
  { code: "en", name: "English", dir: "ltr" },
  { code: "de", name: "Deutsch", dir: "ltr" },
  { code: "fr", name: "Français", dir: "ltr" },
  { code: "es", name: "Español", dir: "ltr" },
  { code: "ha", name: "Hausa", dir: "ltr" },
  { code: "zh-CN", name: "中文", dir: "ltr" },
  { code: "ar", name: "العربية", dir: "rtl" },
];

const GOOGLE_TRANSLATE_SCRIPT_ID = "google-translate-script";
const GOOGLE_TRANSLATE_CONTAINER_ID = "google_translate_element";
const INCLUDED_LANGUAGES = LANGUAGES.map((lang) => lang.code).join(",");
const TRANSLATION_TIMEOUT_MS = 4000;

interface GoogleTranslateConstructor {
  new (
    options: {
      pageLanguage: string;
      includedLanguages: string;
      autoDisplay: boolean;
    },
    elementId: string
  ): unknown;
}

interface TranslateWindow extends Window {
  google?: {
    translate?: {
      TranslateElement?: GoogleTranslateConstructor;
    };
  };
  googleTranslateElementInit?: () => void;
}

const readGoogTransCookie = (): string => {
  if (typeof document === "undefined") return "en";
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;]+)/);
  const code = match?.[1] ? decodeURIComponent(match[1]) : "en";
  return LANGUAGES.some((item) => item.code === code) ? code : "en";
};

const writeGoogTransCookie = (langCode: string) => {
  const host = window.location.hostname;
  const expiry =
    langCode === "en"
      ? "expires=Thu, 01 Jan 1970 00:00:00 GMT"
      : "max-age=31536000";
  const value = langCode === "en" ? "" : `/en/${langCode}`;

  document.cookie = `googtrans=${value}; path=/; ${expiry}; SameSite=Lax`;
  if (host.includes(".") && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    document.cookie = `googtrans=${value}; domain=.${host}; path=/; ${expiry}; SameSite=Lax`;
  }
};

const applyDirection = (langCode: string) => {
  const option = LANGUAGES.find((item) => item.code === langCode);
  document.documentElement.dir = option?.dir ?? "ltr";
};

const triggerTranslateSelect = (langCode: string): boolean => {
  const select = document.querySelector<HTMLSelectElement>(".goog-te-combo");
  if (!select) return false;
  select.value = langCode;
  select.dispatchEvent(new Event("change"));
  return true;
};

const ensureGoogleTranslateLoaded = (targetLang: string) => {
  const win = window as TranslateWindow;

  const initWidget = () => {
    const TranslateElement = win.google?.translate?.TranslateElement;
    if (!TranslateElement) return;

    const container = document.getElementById(GOOGLE_TRANSLATE_CONTAINER_ID);
    if (container && container.childElementCount === 0) {
      new TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: INCLUDED_LANGUAGES,
          autoDisplay: false,
        },
        GOOGLE_TRANSLATE_CONTAINER_ID
      );
    }

    if (targetLang !== "en") {
      let attempts = 0;
      const timer = window.setInterval(() => {
        attempts += 1;
        if (triggerTranslateSelect(targetLang) || attempts >= 25) {
          window.clearInterval(timer);
        }
      }, 140);
    }
  };

  if (win.google?.translate?.TranslateElement) {
    initWidget();
    return;
  }

  win.googleTranslateElementInit = initWidget;

  if (document.getElementById(GOOGLE_TRANSLATE_SCRIPT_ID)) {
    return;
  }

  const script = document.createElement("script");
  script.id = GOOGLE_TRANSLATE_SCRIPT_ID;
  script.src =
    "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  script.async = true;
  document.body.appendChild(script);
};

export const LanguageSwitcher = () => {
  const [activeLang, setActiveLang] = useState("en");
  const [pendingLang, setPendingLang] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const cleanupRef = useRef<(() => void) | null>(null);

  const clearPendingWatcher = useCallback(() => {
    cleanupRef.current?.();
    cleanupRef.current = null;
  }, []);

  useEffect(() => {
    const saved = readGoogTransCookie();
    setActiveLang(saved);
    applyDirection(saved);
    if (saved !== "en") {
      ensureGoogleTranslateLoaded(saved);
    }
    return () => clearPendingWatcher();
  }, [clearPendingWatcher]);

  const watchForTranslationComplete = useCallback(
    (targetLang: string) => {
      clearPendingWatcher();

      const finish = () => {
        clearPendingWatcher();
        setPendingLang(null);
        setOpen(false);
      };

      const normalizedTarget = targetLang.toLowerCase();
      const observer = new MutationObserver(() => {
        const html = document.documentElement;
        const currentDocLang = html.lang.toLowerCase();
        const hasTranslatedClass =
          html.classList.contains("translated-ltr") ||
          html.classList.contains("translated-rtl");

        if (
          hasTranslatedClass &&
          (currentDocLang === normalizedTarget ||
            currentDocLang.startsWith(normalizedTarget.split("-")[0]))
        ) {
          finish();
        }
      });

      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class", "lang"],
      });

      const timeoutId = window.setTimeout(finish, TRANSLATION_TIMEOUT_MS);

      cleanupRef.current = () => {
        observer.disconnect();
        window.clearTimeout(timeoutId);
      };
    },
    [clearPendingWatcher]
  );

  const handleSelectLanguage = (event: Event, langCode: string) => {
    event.preventDefault();
    if (pendingLang || langCode === activeLang) {
      if (!pendingLang) setOpen(false);
      return;
    }

    writeGoogTransCookie(langCode);
    applyDirection(langCode);
    setActiveLang(langCode);
    setPendingLang(langCode);

    if (langCode === "en") {
      window.location.reload();
      return;
    }

    watchForTranslationComplete(langCode);

    if (!triggerTranslateSelect(langCode)) {
      ensureGoogleTranslateLoaded(langCode);
    }
  };

  const isTranslating = pendingLang !== null;

  return (
    <>
      <div
        id={GOOGLE_TRANSLATE_CONTAINER_ID}
        className="hidden"
        aria-hidden="true"
      />
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="notranslate"
            translate="no"
            aria-busy={isTranslating}
          >
            {isTranslating ? (
              <Loader2 className="h-[1.2rem] w-[1.2rem] animate-spin text-primary" />
            ) : (
              <Globe className="h-[1.2rem] w-[1.2rem]" />
            )}
            <span className="sr-only">
              {isTranslating ? "Translating page" : "Translate page"}
            </span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="notranslate min-w-[150px]"
          translate="no"
        >
          {LANGUAGES.map((language) => {
            const isPendingItem = pendingLang === language.code;
            const isSelected = activeLang === language.code;

            return (
              <DropdownMenuItem
                key={language.code}
                disabled={isTranslating && !isPendingItem}
                onSelect={(event) => handleSelectLanguage(event, language.code)}
                className="flex items-center justify-between gap-3 cursor-pointer"
              >
                <span>{language.name}</span>
                {isPendingItem ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
                ) : isSelected ? (
                  <Check className="h-3.5 w-3.5 text-primary" />
                ) : null}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};
