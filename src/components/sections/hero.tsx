import Image from "next/image";
import { Download, GitBranch, Link, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Profile } from "@/lib/types/database";

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section
      id="hero"
      className="relative scroll-mt-20 overflow-hidden border-b border-border/60 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand/15 via-transparent to-transparent dark:from-brand/10" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:px-8">
        <div className="space-y-6">
          <p className="text-sm font-medium text-brand">
            {profile.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5" />
                {profile.location}
              </span>
            )}
          </p>
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="text-brand dark:bg-gradient-to-r dark:from-emerald-400 dark:to-teal-300 dark:bg-clip-text dark:text-transparent">
              {profile.name}
            </span>
          </h1>
          <p className="text-xl text-muted-foreground sm:text-2xl">
            {profile.title}
          </p>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {profile.resume_download_url && (
              <Button render={<a href={profile.resume_download_url} download target="_blank" rel="noopener noreferrer" />}>
                <Download className="size-4" />
                Download Resume
              </Button>
            )}
            <Button variant="outline" render={<a href={`mailto:${profile.email}`} />}>
              <Mail className="size-4" />
              Email Me
            </Button>
          </div>

          <div className="flex items-center gap-3 pt-2">
            {profile.github_url && (
              <a
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label="GitHub"
              >
                <GitBranch className="size-5" />
              </a>
            )}
            {profile.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label="LinkedIn"
              >
                <Link className="size-5" />
              </a>
            )}
          </div>
        </div>

        {profile.avatar_url && (
          <div className="relative mx-auto size-48 shrink-0 sm:size-56 lg:size-64">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand/25 to-brand/5 blur-2xl dark:from-brand/30 dark:to-teal-500/10" />
            <Image
              src={profile.avatar_url}
              alt={profile.name}
              width={256}
              height={256}
              className="relative rounded-full object-cover ring-2 ring-brand/40"
              priority
            />
          </div>
        )}
      </div>
    </section>
  );
}
