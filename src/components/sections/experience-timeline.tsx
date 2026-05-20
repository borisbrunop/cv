import { MapPin } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { formatDateRange } from "@/lib/format";
import type { Experience } from "@/lib/types/database";

export function ExperienceTimeline({
  experience,
}: {
  experience: Experience[];
}) {
  if (experience.length === 0) return null;

  return (
    <section id="experience" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey and key contributions."
        />

        <div className="relative space-y-0">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border md:left-[11px]" />

          {experience.map((item, index) => (
            <div
              key={item.id}
              className="relative grid gap-4 pb-12 pl-8 md:grid-cols-[200px_1fr] md:gap-8 md:pl-12 md:pb-14 last:pb-0"
            >
              <div className="absolute left-0 top-1.5 size-4 rounded-full border-2 border-brand bg-background md:left-1 md:size-5" />

              <div className="text-sm text-muted-foreground md:pt-0.5">
                <time dateTime={item.start_date}>
                  {formatDateRange(item.start_date, item.end_date)}
                </time>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="font-heading text-lg font-semibold">
                    {item.role}
                  </h3>
                  <p className="text-brand">{item.company}</p>
                  {item.location && (
                    <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="size-3.5" />
                      {item.location}
                    </p>
                  )}
                </div>

                {item.description.length > 0 && (
                  <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description.map((line, i) => (
                      <li key={`${item.id}-${index}-${i}`} className="flex gap-2">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-brand" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
