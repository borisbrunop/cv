import { Mail, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { ContactForm } from "@/components/sections/contact-form";
import type { Profile } from "@/lib/types/database";

export function ContactSection({ profile }: { profile: Profile }) {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border/60 bg-muted/20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Contact"
          subtitle="Have a project in mind? I'd love to hear from you."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Fill out the form and your message will be saved securely. I
              typically respond within 1–2 business days.
            </p>
            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="size-4 text-brand" />
                  {profile.email}
                </a>
              </li>
              {profile.location && (
                <li className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="size-4 text-brand" />
                  {profile.location}
                </li>
              )}
            </ul>
          </div>

          <div className="rounded-xl border border-border/60 bg-card p-6 shadow-sm">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
