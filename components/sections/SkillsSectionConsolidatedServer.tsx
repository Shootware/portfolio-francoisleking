import { loadAdminDataServer } from "@/lib/admin-data-server";
import { SkillsSectionConsolidated } from "./SkillsSectionConsolidated";
import { UPDATED_DEFAULT_SKILLS } from "@/content/skills-defaults";

export default async function SkillsSectionConsolidatedServer() {
  const adminData = await loadAdminDataServer();

  // Merge admin data with defaults - use optional chaining for safety
  const skillsData = {
    ...UPDATED_DEFAULT_SKILLS,
    ...adminData.skills,
    items: adminData.skills?.items ?? UPDATED_DEFAULT_SKILLS.items,
  };

  return <SkillsSectionConsolidated skillsData={skillsData} />;
}
