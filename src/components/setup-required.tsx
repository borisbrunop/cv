import { Database } from "lucide-react";

export function SetupRequired() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-brand/10">
        <Database className="size-7 text-brand" />
      </div>
      <div className="max-w-lg space-y-3">
        <h1 className="font-heading text-2xl font-semibold">
          Supabase not configured
        </h1>
        <p className="text-muted-foreground">
          Copy <code className="rounded bg-muted px-1.5 py-0.5 text-sm">.env.example</code> to{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-sm">.env.local</code>, add your
          project URL and anon key, then run the SQL migration in{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-sm">supabase/migrations/</code>.
        </p>
      </div>
    </div>
  );
}
