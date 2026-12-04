"use client";

import React from "react";

interface SocialIconProps {
  size?: number;
  color?: string;
  className?: string;
  "aria-hidden"?: boolean;
  "aria-label"?: string;
}

/**
 * Custom SVG icons for social media brands
 * These are not available in newer versions of lucide-react
 */

export function GithubIcon({ size = 24, color = "currentColor", className = "", ...props }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={true}
      {...props}
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

export function LinkedinIcon({ size = 24, color = "currentColor", className = "", ...props }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={true}
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function TwitterIcon({ size = 24, color = "currentColor", className = "", ...props }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={true}
      {...props}
    >
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83 7 7 0 0 0-2.23-.53" />
    </svg>
  );
}

export function FacebookIcon({ size = 24, color = "currentColor", className = "", ...props }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={true}
      {...props}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function InstagramIcon({ size = 24, color = "currentColor", className = "", ...props }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={true}
      {...props}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function TikTokIcon({ size = 24, color = "currentColor", className = "", ...props }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={true}
      {...props}
    >
      <path d="M15 3a6 6 0 0 1 6 6v9a6 6 0 0 1-6 6h-1.5a1.5 1.5 0 0 0 0 3H21a9 9 0 0 0 0-18h-1.5a1.5 1.5 0 0 0 0 3H15v12a1.5 1.5 0 0 1-3 0v-6.5a1 1 0 0 1 1-1h5a1 1 0 0 0 0-2h-5V3z" />
    </svg>
  );
}

export function DiscordIcon({ size = 24, color = "currentColor", className = "", ...props }: SocialIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={true}
      {...props}
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.675 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.083.083 0 0 0 .031.057 19.9 19.9 0 0 0 5.003 2.117.077.077 0 0 0 .078-.037c.23-.57.508-1.13.83-1.585a18.275 18.275 0 0 0 5.296 0c.321.455.599 1.016.83 1.585a.077.077 0 0 0 .078.037 19.839 19.839 0 0 0 5.003-2.117.077.077 0 0 0 .032-.057c.58-6.175-.72-10.897-3.548-13.66a.061.061 0 0 0-.031-.03z" />
      <path d="M9.066 11.39c0 .552-.436 1-.97 1-.533 0-.97-.448-.97-1 0-.553.437-1 .97-1 .534 0 .97.447.97 1z" />
      <path d="M14.944 11.39c0 .552-.436 1-.97 1-.533 0-.97-.448-.97-1 0-.553.437-1 .97-1 .534 0 .97.447.97 1z" />
    </svg>
  );
}

// Type for icon components that can be either our custom icons or Lucide icons
type IconComponent = React.ComponentType<SocialIconProps> | null;

// Export all social icons as a map for easy access
export const SOCIAL_ICON_MAP: Record<string, IconComponent> = {
  github: GithubIcon,
  Github: GithubIcon,
  linkedin: LinkedinIcon,
  Linkedin: LinkedinIcon,
  LinkedIn: LinkedinIcon,
  twitter: TwitterIcon,
  Twitter: TwitterIcon,
  x: TwitterIcon,
  X: TwitterIcon,
  facebook: FacebookIcon,
  Facebook: FacebookIcon,
  instagram: InstagramIcon,
  Instagram: InstagramIcon,
  tiktok: TikTokIcon,
  TikTok: TikTokIcon,
  discord: DiscordIcon,
  Discord: DiscordIcon,
  // Lucide icons (handled separately in components)
  mail: null,
  Mail: null,
  globe: null,
  Globe: null,
  video: null,
  Video: null,
};

export function getSocialIcon(name: string): IconComponent {
  return SOCIAL_ICON_MAP[name] ?? null;
}
