
import {
  Link as LinkIcon,
} from "lucide-react";

import { GithubIcon, LinkedinIcon, TelegramIcon, XTwitterIcon } from "@/lib/brand-icons";
import type { Dictionary } from "@/types/dictionary";

export { GithubIcon, LinkedinIcon, TelegramIcon, XTwitterIcon };

export const NAV_LINKS = (dictionary: Dictionary["nav"]) => [
  { href: "#home", label: dictionary.home },
  { href: "#about", label: dictionary.about },
  { href: "#capabilities", label: dictionary.capabilities },
  { href: "#work", label: dictionary.work },
  { href: "#github", label: dictionary.github },
];

export const GITHUB_URL = "https://github.com/criptichood";

export const CONTACT_EMAIL = "hello@criptichood.com";

export const TELEGRAM_URL = "https://t.me/criptichood";

export const SOCIAL_LINKS = [
  {
    name: "Telegram",
    url: TELEGRAM_URL,
    Icon: TelegramIcon,
  },
  {
    name: "X/Twitter",
    url: "https://twitter.com/CripticHood",
    Icon: XTwitterIcon,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/emmanuel-g-3b7483bb/",
    Icon: LinkedinIcon,
  },
  {
    name: "Linktree",
    url: "https://linktr.ee/CripticHood",
    Icon: LinkIcon,
  },
];
