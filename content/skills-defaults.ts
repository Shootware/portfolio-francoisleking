export type PublicSkill = {
  id: string;
  category: string;
  name: string;
  level: number;
  icon: string;
  orderIndex: number;
};

const skill = (
  id: number,
  category: string,
  name: string,
  level: number,
  icon: string,
  orderIndex: number,
): PublicSkill => ({
  id: `skill-${id}`,
  category,
  name,
  level,
  icon,
  orderIndex,
});

export const UPDATED_DEFAULT_SKILLS = {
  items: [
    skill(1, "web", "HTML5 / CSS3", 4.5, "Code", 0),
    skill(2, "web", "JavaScript", 4, "Code", 1),
    skill(3, "web", "TypeScript", 3.5, "Code", 2),
    skill(4, "web", "React.js", 4, "Code", 3),
    skill(5, "web", "Next.js", 3.5, "Code", 4),
    skill(6, "web", "Node.js", 3.5, "Server", 5),
    skill(7, "web", "Python", 3.5, "Terminal", 6),
    skill(8, "web", "Django", 3, "Server", 7),
    skill(9, "web", "Tailwind CSS", 4.5, "Palette", 8),

    skill(10, "mobile", "Flutter", 3.5, "Smartphone", 0),
    skill(11, "mobile", "Dart", 3.5, "Code", 1),
    skill(12, "mobile", "Firebase", 4, "Database", 2),
    skill(13, "mobile", "Riverpod", 3, "GitBranch", 3),

    skill(14, "ai", "IA générative", 4.5, "Cpu", 0),
    skill(15, "ai", "Prompt Engineering", 4.5, "Terminal", 1),
    skill(16, "ai", "AI Agents", 4, "Bot", 2),
    skill(17, "ai", "Vibe Coding", 4.5, "Sparkles", 3),
    skill(18, "ai", "Développement assisté par IA", 4.5, "WandSparkles", 4),
    skill(19, "ai", "Automatisation par IA", 4, "Workflow", 5),
    skill(20, "ai", "Intégration de solutions IA", 3.5, "Puzzle", 6),

    skill(21, "design", "Design graphique", 4, "Palette", 0),
    skill(22, "design", "UI Design", 4, "Layout", 1),
    skill(23, "design", "UX Design", 3.5, "Eye", 2),
    skill(24, "design", "Création de visuels publicitaires", 4, "Image", 3),
    skill(25, "design", "Identité visuelle", 3.5, "PenTool", 4),

    skill(26, "video", "Montage vidéo", 4, "Video", 0),
    skill(27, "video", "Motion Design 2D", 3.5, "Move", 1),
    skill(28, "video", "Animation graphique", 3.5, "Sparkles", 2),
    skill(29, "video", "FFmpeg", 3, "Film", 3),
    skill(30, "video", "Création de contenus numériques", 4, "Clapperboard", 4),

    skill(31, "backend", "API REST", 3.5, "Globe", 0),
    skill(32, "backend", "Firebase / Firestore", 4, "Database", 1),
    skill(33, "backend", "Supabase", 3, "Database", 2),
    skill(34, "backend", "Gestion des bases de données", 3.5, "Table", 3),

    skill(35, "office", "Microsoft Word", 4.5, "FileText", 0),
    skill(36, "office", "Microsoft Excel", 4, "Table", 1),
    skill(37, "office", "Microsoft PowerPoint", 4.5, "Presentation", 2),
    skill(38, "office", "Microsoft Access", 3.5, "Database", 3),
    skill(39, "office", "Suite Microsoft Office", 4.5, "Briefcase", 4),

    skill(40, "tools", "Git & GitHub", 4, "GitBranch", 0),
    skill(41, "tools", "Visual Studio Code", 4.5, "Code", 1),
    skill(42, "tools", "Vercel", 4, "Cloud", 2),
    skill(43, "tools", "npm", 4, "Package", 3),
    skill(44, "tools", "PowerShell", 3, "Terminal", 4),
    skill(45, "tools", "Claude Code", 4, "Bot", 5),
    skill(46, "tools", "Gemini CLI", 4, "Bot", 6),
    skill(47, "tools", "Codex", 4, "Bot", 7),

    skill(48, "maintenance", "Maintenance informatique", 4, "Wrench", 0),
    skill(49, "maintenance", "Installation et configuration logicielle", 4, "Settings", 1),
    skill(50, "maintenance", "Diagnostic et dépannage", 4, "Search", 2),
    skill(51, "maintenance", "Gestion de parc informatique", 4, "Monitor", 3),
  ],
};
