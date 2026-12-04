"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Settings, Mail, MapPin, Code, ExternalLink } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/icons/sources/socialIcons";
import { springs } from "@/lib/motion-tokens";
import { useShouldAnimate } from "@/hooks/use-reduced-motion";

interface PersonalData {
  name: string;
  email: string;
  location: string;
  socials: Array<{ label: string; href: string; icon: string }>;
}

interface FooterClientProps {
  personalData: PersonalData;
}

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; color?: string; className?: string }>> = {
  Github: GithubIcon,
  GitHub: GithubIcon,
  Linkedin: LinkedinIcon,
  LinkedIn: LinkedinIcon,
  Twitter: TwitterIcon,
  X: TwitterIcon,
  Mail,
  MapPin,
  ExternalLink,
  Settings,
  Code,
};

export function FooterClient({ personalData }: FooterClientProps) {
  const year = new Date().getFullYear();
  const shouldAnimate = useShouldAnimate();

  return (
    <footer
      role="contentinfo"
      className="relative overflow-hidden"
      style={{
        background: "var(--footer-bg, var(--hero-bg))",
        borderTop: "1px solid var(--window-border)",
      }}
    >
      {/* Animated gradient mesh background */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at 50% 0%, var(--color-accent-dim, transparent) 0%, transparent 60%),
            radial-gradient(ellipse 40% 60% at 0% 100%, var(--color-accent-dim, transparent) 0%, transparent 50%),
            radial-gradient(ellipse 40% 60% at 100% 100%, var(--color-accent-dim, transparent) 0%, transparent 50%)
          `,
          opacity: 0.15,
        }}
      />

      {/* Subtle grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage: `
            linear-gradient(var(--window-border) 1px, transparent 1px),
            linear-gradient(90deg, var(--window-border) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          opacity: 0.03,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 py-12 sm:py-16 lg:py-20">
        
        {/* Main content grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand column */}
          <motion.div
            initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springs.gentle}
            className="lg:col-span-1"
          >
            <Link
              href="#hero"
              className="inline-block mb-6 transition-opacity hover:opacity-80"
              aria-label="Retour en haut — François Leking"
            >
              <span className="font-display font-bold text-2xl tracking-tight" style={{
                backgroundImage: "linear-gradient(135deg, var(--color-accent-light), var(--color-accent))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                FL
              </span>
              <span className="ml-1 text-base font-normal" style={{ color: "var(--color-subtle)" }}>
                .dev
              </span>
            </Link>
            
            <p className="text-sm text-[var(--hero-text-muted)] leading-relaxed max-w-xs opacity-80">
              Tech Lead & Software Architect. Building scalable systems with clean architecture.
            </p>

            {/* Contact mini */}
            <div className="mt-6 space-y-3 text-sm">
              <a
                href={`mailto:${personalData.email}`}
                className="flex items-center gap-2 text-[var(--hero-text-muted)] hover:text-[var(--hero-text-main)] transition-colors group"
                aria-label={`Email: ${personalData.email}`}
              >
                <Mail size={14} className="group-hover:text-[var(--color-accent)] transition-colors" aria-hidden="true" />
                <span className="font-mono">{personalData.email}</span>
              </a>
              <div className="flex items-center gap-2 text-[var(--hero-text-muted)]">
                <MapPin size={14} aria-hidden="true" />
                <span>{personalData.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.nav
            initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springs.gentle, delay: 0.05 }}
            aria-label="Navigation du site"
            className="lg:col-span-1"
          >
            <h3 className="text-[10px] font-mono tracking-widest uppercase text-[var(--hero-text-muted)] opacity-50 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5" role="list">
              {[
                { label: "Accueil", href: "#hero" },
                { label: "À propos", href: "#about" },
                { label: "Compétences", href: "#skills" },
                { label: "Projets", href: "#projects" },
                { label: "Formation", href: "#formation" },
                { label: "Parcours", href: "#experience" },
                { label: "Contact", href: "#contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--hero-text-muted)] hover:text-[var(--hero-text-main)] transition-colors group inline-flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--window-border)] group-hover:bg-[var(--color-accent)] transition-colors" aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Social / External */}
          <motion.div
            initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springs.gentle, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <h3 className="text-[10px] font-mono tracking-widest uppercase text-[var(--hero-text-muted)] opacity-50 mb-4">
              Réseaux
            </h3>
            <ul className="space-y-2.5" role="list">
              {personalData.socials.map(({ label, href, icon }) => {
                const Icon = ICON_MAP[icon] || ExternalLink;
                return (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 text-sm text-[var(--hero-text-muted)] hover:text-[var(--hero-text-main)] transition-colors group"
                      aria-label={`Voir mon profil ${label}`}
                    >
                      <span className="w-8 h-8 rounded-xl flex items-center justify-center bg-[var(--window-bg)] border border-[var(--window-border)] group-hover:border-[var(--color-accent)] transition-colors">
                        <Icon size={14} className="text-[var(--hero-text-muted)] group-hover:text-[var(--color-accent)] transition-colors" aria-hidden="true" />
                      </span>
                      <span>{label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Developer tools / Admin */}
          <motion.div
            initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springs.gentle, delay: 0.15 }}
            className="lg:col-span-1"
          >
            <h3 className="text-[10px] font-mono tracking-widest uppercase text-[var(--hero-text-muted)] opacity-50 mb-4">
              Développeur
            </h3>
            <ul className="space-y-2.5" role="list">
              <li>
                <Link
                  href="/admin"
                  className="flex items-center gap-2.5 text-sm text-[var(--hero-text-muted)] hover:text-[var(--color-accent)] transition-colors group"
                  aria-label="Accéder à l\'administration"
                >
                  <span className="w-8 h-8 rounded-xl flex items-center justify-center bg-[var(--window-bg)] border border-[var(--window-border)] group-hover:border-[var(--color-accent)] transition-colors">
                    <Settings size={14} className="text-[var(--hero-text-muted)] group-hover:text-[var(--color-accent)] transition-colors" aria-hidden="true" />
                  </span>
                  <span>Administration</span>
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/francoisleking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-[var(--hero-text-muted)] hover:text-[var(--hero-text-main)] transition-colors group"
                  aria-label="Voir mon GitHub"
                >
                  <span className="w-8 h-8 rounded-xl flex items-center justify-center bg-[var(--window-bg)] border border-[var(--window-border)] group-hover:border-[var(--color-accent)] transition-colors">
                    <Code size={14} className="text-[var(--hero-text-muted)] group-hover:text-[var(--color-accent)] transition-colors" aria-hidden="true" />
                  </span>
                  <span>Code source</span>
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="flex items-center gap-2.5 text-sm text-[var(--hero-text-muted)] hover:text-[var(--hero-text-main)] transition-colors group"
                  aria-label="Me contacter"
                >
                  <span className="w-8 h-8 rounded-xl flex items-center justify-center bg-[var(--window-bg)] border border-[var(--window-border)] group-hover:border-[var(--color-accent)] transition-colors">
                    <Mail size={14} className="text-[var(--hero-text-muted)] group-hover:text-[var(--color-accent)] transition-colors" aria-hidden="true" />
                  </span>
                  <span>Me contacter</span>
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          initial={shouldAnimate ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={{ ...springs.gentle, delay: 0.2 }}
          className="my-10 h-px w-full"
          style={{
            background: "linear-gradient(90deg, transparent, var(--window-border), transparent)",
            opacity: 0.4,
          }}
          aria-hidden="true"
        />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center md:items-center justify-between gap-4">
          {/* Copyright */}
          <motion.p
            initial={shouldAnimate ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...springs.gentle, delay: 0.25 }}
            className="text-xs text-[var(--hero-text-muted)] opacity-70 text-center md:text-left"
          >
            © {year} <span className="font-medium text-[var(--hero-text-main)]">{personalData.name}</span>
            <span className="mx-2 opacity-30">·</span>
            Fait avec <span className="text-red-500" aria-hidden="true">?</span> à Yaoundé
          </motion.p>

          {/* Admin shortcut + keyboard hint */}
          <motion.div
            initial={shouldAnimate ? { opacity: 0, x: 20 } : { opacity: 1, x: 0 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...springs.gentle, delay: 0.3 }}
            className="flex items-center gap-3"
          >
            <Link
              href="/admin"
              className="text-xs font-sans tracking-wide text-[var(--hero-text-muted)] opacity-50 hover:opacity-100 hover:text-[var(--color-accent)] transition-all duration-200 flex items-center gap-1.5 group"
              aria-label="Accéder à l\'administration"
              title="Administration (??A)"
            >
              <Settings size={11} aria-hidden="true" className="group-hover:rotate-45 transition-transform" />
              <span className="hidden sm:inline">Admin</span>
              <kbd className="hidden md:inline-flex px-1.5 py-0.5 text-[9px] font-mono bg-[var(--window-bg)] border border-[var(--window-border)] rounded">
                ??A
              </kbd>
            </Link>

            {/* Theme indicator */}
            <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono rounded-full bg-[var(--window-bg)] border border-[var(--window-border)] text-[var(--hero-text-muted)] opacity-50">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--color-accent)]" />
              </span>
              Live
            </span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
