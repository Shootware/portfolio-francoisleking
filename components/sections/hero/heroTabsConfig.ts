"use client";

import { motionTokens } from "@/lib/motion-tokens";

/* ============================================================
   TYPES
   ============================================================ */

export type WindowTab =
  | "photo"
  | "code";

export interface TabConfig {
  id: WindowTab;
  label: string;
  icon: string;
  content: TabContent;
}

export type TabContent =
  | { type: "photo" }
  | { type: "code"; lines: string[] };

/* ============================================================
   CONSTANTS — 5 Tabs with Clean Syntax-Highlighted Content
   ============================================================ */

const PAIR_IMPAIR_PY = [
  "nombre = int(input(\"Entrez un nombre : \"))",
  "",
  "if nombre % 2 == 0:",
  "    print(nombre, \"est un nombre pair.\")",
  "else:",
  "    print(nombre, \"est un nombre impair.\")",
];

/* ── Single source of truth: label + icon together ── */
export const TECH_ITEMS = [
  { label: "NEXT.JS", src: "/icons/nextjs.svg" },
  { label: "PYTHON", src: "/icons/python.svg" },
  { label: "CSS3", src: "/icons/css3.svg" },
  { label: "DOCKER", src: "/icons/docker.svg" },
  { label: "POSTGRES", src: "/icons/postgres.svg" },
] as const;

export const TABS_CONFIG: TabConfig[] = [
  {
    id: "photo",
    label: "photo.png",
    icon: "◇",
    content: { type: "photo" },
  },
  {
    id: "code",
    label: "pair-impair.py",
    icon: "◇",
    content: { type: "code", lines: PAIR_IMPAIR_PY },
  },
];

/* Messages cyclés par la machine à écrire du héros */
export const HERO_PHRASES = [
  "Bienvenue sur mon portfolio",
  "Tech Lead & Software Architect",
  "Comment puis-je vous aider ?",
  "Créons ensemble votre prochain projet",
] as const;

/* ── Cycle durations from motionTokens (converted to ms) ── */
export const PHOTO_DURATION = motionTokens.duration.heroPhoto * 1000;
export const CONTENT_DURATION = motionTokens.duration.heroContent * 1000;

export const EASE_OUT_EXPO = motionTokens.easing.expo;
