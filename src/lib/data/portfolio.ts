import { createClient } from "@/lib/supabase/server";
import type { PortfolioData } from "@/lib/types/database";

export async function getPortfolioData(): Promise<PortfolioData> {
  const supabase = await createClient();

  const [profileResult, experienceResult, projectsResult, skillsResult] =
    await Promise.all([
      supabase.from("profile").select("*").single(),
      supabase
        .from("experience")
        .select("*")
        .order("order_index", { ascending: false })
        .order("start_date", { ascending: false }),
      supabase
        .from("projects")
        .select("*")
        .order("order_index", { ascending: false }),
      supabase
        .from("skills")
        .select("*")
        .order("order_index", { ascending: true }),
    ]);

  if (profileResult.error) {
    throw new Error(`Failed to fetch profile: ${profileResult.error.message}`);
  }
  if (experienceResult.error) {
    throw new Error(
      `Failed to fetch experience: ${experienceResult.error.message}`
    );
  }
  if (projectsResult.error) {
    throw new Error(
      `Failed to fetch projects: ${projectsResult.error.message}`
    );
  }
  if (skillsResult.error) {
    throw new Error(`Failed to fetch skills: ${skillsResult.error.message}`);
  }

  return {
    profile: profileResult.data,
    experience: experienceResult.data ?? [],
    projects: projectsResult.data ?? [],
    skills: skillsResult.data ?? [],
  };
}
