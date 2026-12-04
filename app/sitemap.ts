// ============================================================
// SEO — sitemap.ts
// Génère le sitemap XML depuis la MÊME source que les pages détail
// (admin Supabase fusionné avec les defaults) pour garantir que
// chaque URL listée existe réellement — zéro 404 pour Google.
// Accessible sur : https://ingabadefrancois.vercel.app/sitemap.xml
// ============================================================

import type { MetadataRoute } from "next";
import { loadAdminDataServer } from "@/lib/admin-data-server";
import { DEFAULT_PROJECTS, DEFAULT_EXPERIENCE } from "@/content/defaults";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ingabadefrancois.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const adminData = await loadAdminDataServer();

  // Même résolution que app/projects/[slug] et app/work/[slug]
  const projects = adminData.projects?.items || DEFAULT_PROJECTS.items;
  const experience = adminData.experience?.items || DEFAULT_EXPERIENCE.items;

  // Pages statiques
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/docs`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  // Pages projets dynamiques (IDs cohérents avec les pages détail)
  const projectPages: MetadataRoute.Sitemap = projects.map(
    (project: { id: string }) => ({
      url: `${BASE_URL}/projects/${project.id}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })
  );

  // Pages expérience/formation (IDs cohérents avec app/work/[slug])
  const workPages: MetadataRoute.Sitemap = experience.map(
    (item: { id: string }) => ({
      url: `${BASE_URL}/work/${item.id}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })
  );

  return [...staticPages, ...projectPages, ...workPages];
}
