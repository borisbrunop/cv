import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { Hero } from "@/components/sections/hero";
import { ProjectsGrid } from "@/components/sections/projects-grid";
import { SkillsSection } from "@/components/sections/skills-section";
import { SetupRequired } from "@/components/setup-required";
import { SiteHeader } from "@/components/site-header";
import { getPortfolioData } from "@/lib/data/portfolio";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const revalidate = 60;

export default async function HomePage() {
  if (!isSupabaseConfigured()) {
    return <SetupRequired />;
  }

  const { profile, experience, projects, skills } = await getPortfolioData();

  return (
    <>
      <SiteHeader name={profile.name} />
      <main>
        <Hero profile={profile} />
        <ExperienceTimeline experience={experience} />
        <ProjectsGrid projects={projects} />
        <SkillsSection skills={skills} />
        <ContactSection profile={profile} />
      </main>
      <footer className="border-t border-border/60 py-8 text-center text-sm text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js &
          Supabase.
        </p>
      </footer>
    </>
  );
}
