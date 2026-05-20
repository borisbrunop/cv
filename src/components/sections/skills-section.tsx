import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { Skill } from "@/lib/types/database";

function groupByCategory(skills: Skill[]): Record<string, Skill[]> {
  return skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});
}

export function SkillsSection({ skills }: { skills: Skill[] }) {
  if (skills.length === 0) return null;

  const grouped = groupByCategory(skills);

  return (
    <section id="skills" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Skills"
          subtitle="Technologies and tools I work with daily."
        />

        <div className="grid gap-10 sm:grid-cols-2">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category} className="space-y-4">
              <h3 className="font-heading text-lg font-medium text-brand">
                {category}
              </h3>
              <div className="space-y-4">
                {items.map((skill) => (
                  <div key={skill.id} className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline" className="font-normal">
                        {skill.name}
                      </Badge>
                      {skill.proficiency_level != null && (
                        <span className="text-xs text-muted-foreground">
                          {skill.proficiency_level}%
                        </span>
                      )}
                    </div>
                    {skill.proficiency_level != null && (
                      <Progress value={skill.proficiency_level} className="h-1.5" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
