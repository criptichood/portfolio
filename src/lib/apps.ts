import { z } from "zod";
import { HubDestinationSchema, type HubDestination } from "@/types/hub";

const rawHubDestinations: HubDestination[] = [
  {
    id: "ideas",
    indexLabel: "01",
    name: "Idea Board",
    description:
      "Capture text, images, links, and voice notes on an infinite board, wire them into ordered steps, and let an AI agent read or update the board through MCP.",
    domain: "ideas.criptichood.com",
    url: "https://ideas.criptichood.com",
    status: "live",
    category: "flagship",
    accessLabel: "Workspace",
    scene: "idea-board",
    previewImage: {
      src: "https://res.cloudinary.com/dwszp4w8i/image/upload/c_limit,w_1400,q_auto,f_auto/v1798133317/multi-tenant-rls-in-postgres-a-supabase-case-stu-2026-12-24-17-26-40_cov2su.webp",
      alt: "Multi-tenant Row Level Security in Postgres and Supabase step-by-step board exported from Idea Board",
      width: 3109,
      height: 2166,
      caption: "Multi-tenant RLS in Postgres & Supabase",
      initialFocus: { x: 0.29, y: 0.14 },
    },
  },
  {
    id: "sitestories",
    indexLabel: "02",
    name: "SiteStories",
    description:
      "Turn construction site photos, daily logs, and Friday packs into room-by-room walks. Clients pin notes on the exact spot, approve items, and see what's next.",
    domain: "sitestories.criptichood.com",
    url: "https://sitestories.criptichood.com",
    status: "live",
    category: "flagship",
    accessLabel: "Site Walks",
    scene: "sitestories",
    phoneScreenshots: [
      {
        slot: "left",
        device: "iphone",
        label: "Walkthrough",
        src: "https://res.cloudinary.com/dwszp4w8i/image/upload/c_limit,w_600,q_auto,f_auto/v1798209466/left-walkthrogh_ynhzuf.jpg",
        alt: "SiteStories mobile room walkthrough screen on iPhone",
      },
      {
        slot: "center",
        device: "iphone",
        label: "Projects",
        src: "https://res.cloudinary.com/dwszp4w8i/image/upload/c_limit,w_600,q_auto,f_auto/v1798209468/center-projects-dash_ctqs3f.jpg",
        alt: "SiteStories projects dashboard screen on iPhone",
      },
      {
        slot: "right",
        device: "android",
        label: "Daily log PDF",
        src: "https://res.cloudinary.com/dwszp4w8i/image/upload/c_limit,w_600,q_auto,f_auto/v1798209466/right-daily-log-pdf_z67r43.jpg",
        alt: "SiteStories exported daily log PDF screen on Android",
      },
    ],
  },
  {
    id: "tools",
    indexLabel: "03",
    name: "Tools",
    description:
      "Simple free utilities for everyday work. Not deployed yet, with PDF and document tools planned first.",
    status: "coming-soon",
    category: "byok-tool",
    accessLabel: "Planned",
    scene: "tools",
  },
  {
    id: "learn",
    indexLabel: "04",
    name: "Learn",
    description:
      "Practical guides on AI security, responsible use, and avoiding lock-in. Not deployed yet.",
    status: "coming-soon",
    category: "learn",
    accessLabel: "Planned",
    scene: "learn",
  },
];

export const HUB_DESTINATIONS: readonly HubDestination[] = z
  .array(HubDestinationSchema)
  .parse(rawHubDestinations);
