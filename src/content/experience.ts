export const EXPERIENCE = {
  status: "Currently · Remote",
  title: "Google Summer of Code",
  year: "2026",
  role: "Open Source Contributor",
  org: "@ Jitsi Meet",
  dates: "May 2026 – Present",
  tech: ["React", "TypeScript", "Redux", "WebRTC", "Window Management API"],
  intro:
    "Selected for GSoC 2026 to architect native multi-screen support for Jitsi Meet — the open-source video platform — in React, TypeScript, and Redux.",
  points: [
    "Engineering a secondary-window rendering pipeline with React Portals and a shared Redux store — reusing a single WebRTC session to eliminate the duplicate participants and 2× bandwidth of a naive multi-tab approach.",
    "Integrating the Window Management API (getScreenDetails) to position the secondary window on a non-primary monitor, with graceful fallback for unsupported browsers.",
    "Building a real-time active-speaker tracker with a 4-tier priority chain (live audio level → dominant speaker → pinned → local), bypassing Jitsi's layout-gated election for instant speaker switching.",
  ],
} as const;
