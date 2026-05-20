# Contact form → Gmail (Database Webhook + Edge Function)

When someone submits the contact form, a row is inserted into `contact_messages`. A **Database Webhook** calls the **`contact-notification`** Edge Function, which sends you an email via **Resend**.

```
Contact form → Supabase INSERT → Database Webhook → Edge Function → Resend → your inbox
```

The Next.js app is unchanged: it still only inserts into Supabase.

---

## 1. Resend account

1. Sign up at [resend.com](https://resend.com).
2. For testing, use their sandbox sender: `onboarding@resend.dev` (only delivers to the email you verified on Resend).
3. For production, add and verify your domain under **Domains**, then use e.g. `Portfolio <hello@yourdomain.com>` as the sender.

---

## 2. Deploy the Edge Function

### Option A — Supabase CLI (recommended)

```bash
# Install CLI: https://supabase.com/docs/guides/cli
npm install -g supabase

supabase login
supabase link --project-ref YOUR_PROJECT_REF
```

Set secrets (used only by the Edge Function, not Next.js):

```bash
supabase secrets set \
  RESEND_API_KEY=re_xxxxxxxx \
  CONTACT_EMAIL=you@gmail.com \
  RESEND_FROM_EMAIL="Portfolio <onboarding@resend.dev>" \
  WEBHOOK_SECRET=choose-a-long-random-string
```

Deploy:

```bash
supabase functions deploy contact-notification
```

Your function URL:

```
https://YOUR_PROJECT_REF.supabase.co/functions/v1/contact-notification
```

### Option B — Supabase Dashboard

1. **Edge Functions** → **Deploy a new function** → name: `contact-notification`.
2. Paste code from [`functions/contact-notification/index.ts`](functions/contact-notification/index.ts).
3. **Project Settings** → **Edge Functions** → **Secrets**, add:

| Secret | Example |
|--------|---------|
| `RESEND_API_KEY` | `re_...` from Resend |
| `CONTACT_EMAIL` | Your Gmail inbox |
| `RESEND_FROM_EMAIL` | `Portfolio <onboarding@resend.dev>` |
| `WEBHOOK_SECRET` | Long random string (same as step 3 below) |

4. Disable JWT verification for this function (Dashboard: function settings → **Verify JWT** off), matching [`config.toml`](config.toml).

---

## 3. Create the Database Webhook

In Supabase Dashboard:

1. **Database** → **Webhooks** → **Create a new hook**.
2. **Name:** `contact_messages_email`
3. **Table:** `contact_messages`
4. **Events:** tick **Insert** only
5. **Webhook configuration:** HTTP Request
6. **Method:** `POST`
7. **URL:**
   ```
   https://YOUR_PROJECT_REF.supabase.co/functions/v1/contact-notification
   ```
8. **HTTP Headers** — add one custom header:

   | Name | Value |
   |------|--------|
   | `x-webhook-secret` | Same value as `WEBHOOK_SECRET` secret |

   Do **not** put the Resend key in the webhook; it stays in Edge Function secrets.

9. **HTTP Parameters** — leave empty  
10. **Timeout:** 5000 ms (or higher if needed)  
11. Save.

---

## 4. Test

1. Submit the contact form on your site (or insert a row in **Table Editor** → `contact_messages`).
2. Check **Edge Functions** → `contact-notification` → **Logs** for errors.
3. Check your inbox (`CONTACT_EMAIL`). With Resend sandbox, mail only goes to your verified Resend email.

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `401 Unauthorized` | `x-webhook-secret` header must match `WEBHOOK_SECRET` exactly |
| `500` + Resend error | Verify `RESEND_API_KEY`, sender domain, and `RESEND_FROM_EMAIL` |
| Webhook never fires | Confirm hook is on `contact_messages` + **Insert** only |
| Email in spam | Verify domain in Resend; use a proper `From` address |
| JWT errors | Set **Verify JWT** to **off** for this function |

---

## Security notes

- `WEBHOOK_SECRET` prevents random callers from triggering emails.
- Keep `RESEND_API_KEY` in Supabase secrets only — never in `.env.local` for the Next app unless you also send mail from Next.js.
- `contact_messages` RLS stays insert-only for anon users; the webhook runs server-side with your project infrastructure.

---

## Optional: read/unread in Supabase

Add a column to mark messages handled in the dashboard:

```sql
alter table public.contact_messages
  add column if not exists read boolean not null default false;
```

Filter `read = false` in Table Editor for a simple inbox view.
