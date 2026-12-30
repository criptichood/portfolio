export type OpenSourceProject = {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  repoUrl: string;
  topics: string[];
  overview: string[];
  highlights: { title: string; body: string }[];
  notes: string[];
};

export const OPEN_SOURCE_SLUGS: Record<string, string> = {
  USBMode: "usbmode",
  LazyScreenRecorder: "lazyscreenrecorder",
  DisplayControl: "displaycontrol",
  "Ingall Firewall": "ingall",
};

export const OPEN_SOURCE_PROJECTS: OpenSourceProject[] = [
  {
    slug: "usbmode",
    name: "USBMode",
    tagline:
      "Share an Android phone's internet and VPN over USB, and transfer files between Android and macOS, Linux, or Windows.",
    status: "Public repository",
    repoUrl: "https://github.com/criptichood/usbmode",
    topics: ["Go", "Tauri", "Networking"],
    overview: [
      "USBMode is a free desktop app that connects an Android phone over USB to a Mac, Linux machine, or Windows PC. It shares mobile data and the phone's active VPN with the computer, and it also handles file transfer.",
      "You do not need to install a companion app on the phone. After enabling USB debugging once and trusting the computer, USBMode can reconnect automatically.",
    ],
    highlights: [
      {
        title: "USB internet and VPN tethering",
        body: "Routes traffic through the phone's active VPN app or regular mobile data, with a virtual network adapter or a local proxy fallback.",
      },
      {
        title: "File transfer",
        body: "Browse internal storage and SD cards, drag and drop files, and use bulk download with smart save rules.",
      },
      {
        title: "Cross-platform desktop app",
        body: "Built with Go and Tauri for macOS, Linux, and Windows.",
      },
      {
        title: "Connection controls",
        body: "Live speed monitor, menu bar readout, and automatic recovery after a cable is replugged.",
      },
    ],
    notes: [
      "Public releases are on GitHub for macOS, Linux, and Windows.",
      "Windows installers bundle the official signed Wintun driver.",
      "No phone app is required.",
    ],
  },
  {
    slug: "lazyscreenrecorder",
    name: "LazyScreenRecorder",
    tagline:
      "Native screenshot annotation studio and screen recorder for macOS, Windows, and Linux, with dual 16:9 and 9:16 export.",
    status: "Public repository",
    repoUrl: "https://github.com/criptichood/lazyscreenrecorder",
    topics: ["Rust", "Tauri", "Desktop"],
    overview: [
      "LazyScreenRecorder is a local-first desktop tool for capturing, annotating, and recording the screen without a browser tab or a heavy suite.",
      "It is built with Rust, Tauri v2, and React 19, with native capture pipelines on macOS and FFmpeg-based recording and export on Windows and Linux.",
    ],
    highlights: [
      {
        title: "Snip and annotate",
        body: "Capture a region, window, or full screen, then add arrows, shapes, text, blur, pixelate, or redaction before saving or copying.",
      },
      {
        title: "Screen recorder",
        body: "Set up the recording frame, choose a display, microphone, quality, and frame rate, then control the recording from a floating pill.",
      },
      {
        title: "Dual-mode export",
        body: "Record one master and export both desktop 16:9 and mobile 9:16 versions with synced audio.",
      },
      {
        title: "Local MCP control",
        body: "An opt-in local-only MCP server with scoped tokens and explicit approval lets coding agents take staged screenshots and recordings.",
      },
    ],
    notes: [
      "macOS 13+ is the feature-complete target.",
      "Windows and Linux builds compile in CI and need FFmpeg with libx264 for recording, export, and thumbnails.",
      "There are no AI features in the app; AI cut controls in the timeline are placeholders.",
    ],
  },
  {
    slug: "displaycontrol",
    name: "DisplayControl",
    tagline:
      "A macOS app and CLI that turns off the built-in display while keeping the lid open.",
    status: "Public repository",
    repoUrl: "https://github.com/criptichood/displaycontrol",
    topics: ["Rust", "Tauri", "macOS"],
    overview: [
      "DisplayControl solves a specific MacBook problem: using an external monitor without driving the built-in panel at the same time, and without closing the lid.",
      "It disconnects displays at the OS level through CoreGraphics instead of dimming them to zero, and it ships with a companion CLI called displayctl.",
    ],
    highlights: [
      {
        title: "Display switching",
        body: "Turn built-in or external displays off and on from the desktop app, menu bar, or displayctl commands.",
      },
      {
        title: "Safety layers",
        body: "A never-blind guard blocks disabling the last active display, and a watcher restores the built-in screen if the external monitor is unplugged.",
      },
      {
        title: "Profiles and automation",
        body: "Save switching profiles such as Desk Single or Dual Studio, choose the primary display, and control layout from scripts.",
      },
      {
        title: "Intel-safe recovery",
        body: "A hidden virtual display anchor keeps WindowServer alive on Intel Macs during an external-display disconnect.",
      },
    ],
    notes: [
      "macOS 13 or newer is required.",
      "Verified on Intel Macs; Apple Silicon is supported by the architecture and community testing is welcome.",
      "Linux and Windows builds run against a synthetic display backend and do not control real displays yet.",
    ],
  },
  {
    slug: "ingall",
    name: "Ingall Firewall",
    tagline:
      "A cross-platform firewall with a Rust policy daemon and desktop UI. In progress.",
    status: "In progress",
    repoUrl: "https://github.com/criptichood/ingall",
    topics: ["Rust", "Security", "Systems"],
    overview: [
      "Ingall Firewall combines a Rust control-plane daemon, a Tauri desktop interface, and platform packet filters for macOS, Linux, and Windows.",
      "It supports packet-level blocking, flow observation, per-app usage accounting, a deterministic threat sweep, and local MCP access for agents.",
    ],
    highlights: [
      {
        title: "Rule enforcement",
        body: "Panic rules, ports, protocols, IPs, CIDRs, countries, and default-block policies across platform backends.",
      },
      {
        title: "Usage and diagnostics",
        body: "Flow observation, per-app usage accounting, alert views, and a threat sweep.",
      },
      {
        title: "Local MCP access",
        body: "Named grants with expiry, revocation, audit logs, and interactive tools for rules, apps, flows, and diagnostics.",
      },
      {
        title: "Platform backends",
        body: "macOS PF anchor, Linux nftables, and Windows firewall backends in source.",
      },
    ],
    notes: [
      "In progress. macOS per-app blocking requires a paid Apple Developer Program membership and a Network Extension entitlement.",
      "PF app isolation is best-effort and can briefly allow new destination IPs.",
      "Linux and Windows backends are implemented but have not been verified on real machines yet.",
    ],
  },
];

export const getOpenSourceProject = (slug: string) =>
  OPEN_SOURCE_PROJECTS.find((project) => project.slug === slug);
