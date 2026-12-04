import { z } from "zod";
import { HubDestinationSchema, type HubDestination } from "@/types/hub";

const rawHubDestinations: HubDestination[] = [
  {
    id: "ideas",
    indexLabel: "01",
    name: "Idea Board",
    description:
      "Boards, cards, notes, checklists, and a calendar. Hand your agent a token and it works the board with you.",
    domain: "ideas.criptichood.com",
    url: "https://ideas.criptichood.com",
    status: "live",
    category: "flagship",
    accessLabel: "Workspace",
    scene: "idea-board",
  },
  {
    id: "sitestories",
    indexLabel: "02",
    name: "SiteStories",
    description:
      "Turn construction daily logs into visual stories for clients. Circle areas on site updates, add comment bubbles, and clarify questions fast.",
    domain: "sitestories.criptichood.com",
    status: "coming-soon",
    category: "flagship",
    accessLabel: "Site Logs",
    scene: "sitestories",
  },
  {
    id: "tools",
    indexLabel: "03",
    name: "Tools",
    description:
      "Simple free utilities for everyday work, starting with refining, generating, and summarising PDFs.",
    domain: "tools.criptichood.com",
    status: "coming-soon",
    category: "byok-tool",
    accessLabel: "Free Utilities",
    scene: "tools",
  },
  {
    id: "learn",
    indexLabel: "04",
    name: "Learn",
    description:
      "Practical guides on AI security, using AI responsibly, avoiding provider lock-in, and separating what actually works from the hype.",
    domain: "learn.criptichood.com",
    status: "coming-soon",
    category: "learn",
    accessLabel: "Guides",
    scene: "learn",
  },
];

export const HUB_DESTINATIONS: readonly HubDestination[] = z
  .array(HubDestinationSchema)
  .parse(rawHubDestinations);
