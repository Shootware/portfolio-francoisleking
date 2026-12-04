"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Monitor,
  Server,
  Cpu,
  Smartphone,
  Megaphone,
  Video,
  Wrench,
  Shield,
  HardDrive,
  Palette,
  Terminal,
  FileText,
} from "lucide-react";
import { useShouldAnimate } from "@/hooks/use-reduced-motion";

interface Skill {
  id: string;
  category: string;
  name: string;
  level: number;
  icon: string;
  orderIndex: number;
}

interface SkillsData {
  items: Skill[];
}

const EASE = [0.16, 1, 0.3, 1] as const;

// Group skills by category
function groupSkillsByCategory(items: Skill[]) {
  const categories: Record<string, Skill[]> = {};
  items.forEach((skill) => {
    if (!categories[skill.category]) {
      categories[skill.category] = [];
    }
    categories[skill.category].push(skill);
  });
  return categories;
}

// Map category to display info
const CATEGORY_CONFIG: Record<
  string,
  {
    title: string;
    description: string;
    icon: typeof Monitor;
    color: string;
    accentBg: string;
  }
> = {
  web: {
    title: "Développement Web",
    description: "Interfaces modernes, applications web et intégration fullstack.",
    icon: Monitor,
    color: "#818cf8",
    accentBg: "rgba(99, 102, 241, 0.05)",
  },
  mobile: {
    title: "Développement Mobile",
    description: "Applications mobiles Flutter, Dart et services Firebase.",
    icon: Smartphone,
    color: "#38bdf8",
    accentBg: "rgba(56, 189, 248, 0.05)",
  },
  ai: {
    title: "Intelligence artificielle & Vibe Coding",
    description: "IA générative, agents, automatisation et développement augmenté.",
    icon: Cpu,
    color: "#c084fc",
    accentBg: "rgba(192, 132, 252, 0.05)",
  },
  design: {
    title: "Graphisme & Design",
    description: "Design graphique, interfaces, expérience utilisateur et identité visuelle.",
    icon: Palette,
    color: "#f472b6",
    accentBg: "rgba(244, 114, 182, 0.05)",
  },
  video: {
    title: "Montage vidéo & Motion Design",
    description: "Montage, animation graphique, motion design et contenus numériques.",
    icon: Video,
    color: "#fb923c",
    accentBg: "rgba(251, 146, 60, 0.05)",
  },
  office: {
    title: "Bureautique",
    description: "Production documentaire, tableurs, présentations et gestion de données.",
    icon: FileText,
    color: "#34d399",
    accentBg: "rgba(52, 211, 153, 0.05)",
  },
  tools: {
    title: "Outils & Environnement",
    description: "Outils de développement, déploiement, CLI et environnements de travail.",
    icon: Terminal,
    color: "#facc15",
    accentBg: "rgba(250, 204, 21, 0.05)",
  },
  frontend: {
    title: "Ingénierie Frontend",
    description: "Interfaces utilisateur réactives, pixel-perfect et cinétiques.",
    icon: Monitor,
    color: "#818cf8",
    accentBg: "rgba(99, 102, 241, 0.05)",
  },
  backend: {
    title: "Architecture Backend",
    description: "Systèmes distribués, bases de données et APIs sécurisées.",
    icon: Server,
    color: "#2dd4bf",
    accentBg: "rgba(20, 184, 166, 0.05)",
  },
  "desktop-mobile": {
    title: "Desktop & Mobile",
    description: "Applications natives multi-plateformes et hybrides.",
    icon: Smartphone,
    color: "#60a5fa",
    accentBg: "rgba(96, 165, 250, 0.05)",
  },
  "ai-tools": {
    title: "IA, DevOps & Outils",
    description: "Automatisation, vision par ordinateur et workflows augmentés.",
    icon: Cpu,
    color: "#60a5fa",
    accentBg: "rgba(96, 165, 250, 0.05)",
  },
  marketing: {
    title: "Marketing Digital",
    description: "Stratégie d'acquisition, contenu et croissance organique.",
    icon: Megaphone,
    color: "#f472b6",
    accentBg: "rgba(244, 114, 182, 0.05)",
  },
  "video-editing": {
    title: "Montage Vidéo & Motion",
    description: "Création contenu, étalonnage, motion design et format court.",
    icon: Video,
    color: "#fb923c",
    accentBg: "rgba(251, 146, 60, 0.05)",
  },
  maintenance: {
    title: "Maintenance & Ops",
    description: "CI/CD, monitoring, migrations et fiabilité production.",
    icon: Wrench,
    color: "#4ade80",
    accentBg: "rgba(74, 222, 128, 0.05)",
  },
  security: {
    title: "Sécurité & Conformité",
    description: "Durcissement, audit, gestion secrets et RGPD.",
    icon: Shield,
    color: "#f87171",
    accentBg: "rgba(248, 113, 113, 0.05)",
  },
  systems: {
    title: "Systèmes & Infrastructure",
    description: "Linux, conteneurs, réseau, bases de données et cloud.",
    icon: HardDrive,
    color: "#a78bfa",
    accentBg: "rgba(167, 139, 250, 0.05)",
  },
};

interface SkillsSectionConsolidatedProps {
  skillsData: SkillsData;
}

export function SkillsSectionConsolidated({ skillsData }: SkillsSectionConsolidatedProps) {
  const shouldAnimate = useShouldAnimate();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const groupedSkills = useMemo(() => groupSkillsByCategory(skillsData.items), [skillsData.items]);
  const categories = Object.keys(groupedSkills);

  // Set initial active category
  useEffect(() => {
    if (!activeCategory && categories.length > 0) {
      setActiveCategory(categories[0]);
    }
  }, [activeCategory, categories]);

  const activeConfig = activeCategory
    ? CATEGORY_CONFIG[activeCategory] || CATEGORY_CONFIG.frontend
    : CATEGORY_CONFIG.frontend;
  const activeSkills = activeCategory ? groupedSkills[activeCategory] : [];
  const ActiveIcon = activeConfig.icon;

  return (
    <section id="skills" className="skills-section-unified relative py-24 sm:py-32">
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">

        {/* ── Header avec apparition masquée ── */}
        <motion.div
          initial={shouldAnimate ? "hidden" : false}
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14 max-w-2xl"
        >
          <div className="about-title-reveal">
            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.8, ease: EASE },
                },
              }}
              className="skills-main-title text-4xl sm:text-5xl font-normal tracking-wide italic"
            >
              Ce que je maîtrise
            </motion.h2>
          </div>
          <motion.div
            variants={{
              hidden: { scaleX: 0 },
              visible: { scaleX: 1, transition: { duration: 0.6, delay: 0.4, ease: EASE } },
            }}
            className="about-title-underline"
            aria-hidden="true"
          />
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.5, ease: EASE } },
            }}
            className="skills-subtitle mt-4 text-sm sm:text-base opacity-60 leading-relaxed"
          >
            Cliquez sur une catégorie pour explorer mes pôles d'expertise.
          </motion.p>
        </motion.div>

        {/* ── Boutons catégories ── */}
        <div
          className="flex flex-wrap gap-2.5 mb-10"
          role="tablist"
          aria-label="Catégories de compétences"
        >
          {categories.map((category, index) => {
            const config = CATEGORY_CONFIG[category] || CATEGORY_CONFIG.frontend;
            const Icon = config.icon;
            const isActive = activeCategory === category;

            return (
              <motion.button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`skills-cat-btn ${isActive ? "active" : ""}`}
                style={{ "--skill-accent": config.color } as React.CSSProperties}
                initial={shouldAnimate ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 + index * 0.06, ease: EASE }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{config.title}</span>
              </motion.button>
            );
          })}
        </div>

        {/* ── Zone définie : panel des compétences ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            role="tabpanel"
            aria-label={activeConfig.title}
            initial={shouldAnimate ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldAnimate ? { opacity: 0, y: -16 } : { opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="skills-panel rounded-2xl border p-6 sm:p-10"
            style={{
              borderColor: "var(--window-border)",
              background: "var(--about-card-bg)",
              "--skill-accent": activeConfig.color,
            } as React.CSSProperties}
          >
            {/* En-tête du panel */}
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: activeConfig.accentBg, border: `1px solid ${activeConfig.color}` }}
              >
                <ActiveIcon size={20} style={{ color: activeConfig.color }} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-sans font-bold tracking-tight text-[var(--hero-text-main)]">
                  {activeConfig.title}
                </h3>
                <p className="text-xs opacity-50 font-mono">
                  // {activeSkills.length} technologies
                </p>
              </div>
            </div>
            <p className="skills-subtitle text-sm opacity-60 leading-relaxed mb-8">
              {activeConfig.description}
            </p>

            {/* Compétences en pills */}
            <div className="flex flex-wrap gap-2.5">
              {activeSkills
                .slice()
                .sort((a, b) => a.orderIndex - b.orderIndex)
                .map((skill, index) => (
                  <motion.div
                    key={skill.id || `${skill.category}-${skill.name}`}
                    className="skills-pill"
                    title={`Niveau ${skill.level}/5`}
                    initial={shouldAnimate ? { opacity: 0, scale: 0.9 } : { opacity: 1, scale: 1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.15 + index * 0.04, ease: EASE }}
                  >
                    <span className="skills-pill-name">{skill.name}</span>
                    <span className="skills-pill-dots" aria-hidden="true">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`skills-pill-dot ${i < skill.level ? "on" : ""}`}
                        />
                      ))}
                    </span>
                  </motion.div>
                ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="skills-footer-line mt-16 h-px w-full opacity-20" />
      </div>
    </section>
  );
}
