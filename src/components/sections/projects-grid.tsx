"use client";

import Image from "next/image";
import { Code2, ExternalLink, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Project } from "@/lib/types/database";

function getAllTags(projects: Project[]): string[] {
  const tags = new Set<string>();
  projects.forEach((p) => p.tags.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
}

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const allTags = useMemo(() => getAllTags(projects), [projects]);

  const filtered = useMemo(() => {
    if (!activeTag) return projects;
    return projects.filter((p) => p.tags.includes(activeTag));
  }, [projects, activeTag]);

  if (projects.length === 0) return null;

  return (
    <section id="projects" className="scroll-mt-20 border-y border-border/60 bg-muted/20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Projects"
          subtitle="Selected work showcasing architecture, craft, and impact."
        />

        {allTags.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-2">
            <Button
              variant={activeTag === null ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTag(null)}
            >
              All
            </Button>
            {allTags.map((tag) => (
              <Button
                key={tag}
                variant={activeTag === tag ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveTag(tag)}
              >
                {tag}
              </Button>
            ))}
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <Card key={project.id} className="flex flex-col overflow-hidden">
              {project.image_url && (
                <div className="relative aspect-video w-full overflow-hidden">
                  <Image
                    src={project.image_url}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover/card:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {project.featured && (
                    <Badge className="absolute right-3 top-3 gap-1 bg-brand text-brand-foreground">
                      <Star className="size-3" />
                      Featured
                    </Badge>
                  )}
                </div>
              )}
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription className="line-clamp-3">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </CardContent>
              <CardFooter className="mt-auto gap-2 border-t-0 bg-transparent pt-0">
                {project.live_url && (
                  <Button
                    variant="outline"
                    size="sm"
                    render={
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <ExternalLink className="size-3.5" />
                    Live
                  </Button>
                )}
                {project.github_url && (
                  <Button
                    variant="ghost"
                    size="sm"
                    render={
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <Code2 className="size-3.5" />
                    Code
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground">
            No projects match this filter.
          </p>
        )}
      </div>
    </section>
  );
}
