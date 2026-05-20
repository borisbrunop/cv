import "jsr:@supabase/functions-js/edge-runtime.d.ts";

type ContactRecord = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

type DatabaseWebhookPayload = {
  type: "INSERT" | "UPDATE" | "DELETE";
  table: string;
  schema: string;
  record: ContactRecord | null;
  old_record: ContactRecord | null;
};

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

async function sendEmailViaResend(record: ContactRecord): Promise<void> {
  const resendApiKey = Deno.env.get("RESEND_API_KEY");
  const contactEmail = Deno.env.get("CONTACT_EMAIL");
  const fromEmail =
    Deno.env.get("RESEND_FROM_EMAIL") ?? "Portfolio <onboarding@resend.dev>";

  if (!resendApiKey || !contactEmail) {
    throw new Error("Missing RESEND_API_KEY or CONTACT_EMAIL secrets");
  }

  const subject = `Portfolio contact: ${record.name}`;
  const html = `
    <h2>New message from your portfolio</h2>
    <p><strong>Name:</strong> ${escapeHtml(record.name)}</p>
    <p><strong>Email:</strong> <a href="mailto:${escapeHtml(record.email)}">${escapeHtml(record.email)}</a></p>
    <p><strong>Received:</strong> ${escapeHtml(record.created_at)}</p>
    <hr />
    <p><strong>Message:</strong></p>
    <p style="white-space: pre-wrap;">${escapeHtml(record.message)}</p>
  `;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [contactEmail],
      reply_to: record.email,
      subject,
      html,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Resend API error (${res.status}): ${err}`);
  }
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  const webhookSecret = Deno.env.get("WEBHOOK_SECRET");
  const incomingSecret = req.headers.get("x-webhook-secret");

  if (!webhookSecret || incomingSecret !== webhookSecret) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }

  let payload: DatabaseWebhookPayload;
  try {
    payload = await req.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  if (payload.type !== "INSERT" || payload.table !== "contact_messages") {
    return jsonResponse({ ok: true, skipped: true });
  }

  const record = payload.record;
  if (!record?.name || !record?.email || !record?.message) {
    return jsonResponse({ error: "Missing contact record fields" }, 400);
  }

  try {
    await sendEmailViaResend(record);
    return jsonResponse({ ok: true, emailed: true });
  } catch (error) {
    console.error("contact-notification error:", error);
    return jsonResponse(
      {
        error: "Failed to send email",
        detail: error instanceof Error ? error.message : "Unknown error",
      },
      500
    );
  }
});
