import { NextResponse } from "next/server";
import { Resend } from "resend";
import { INQUIRY_EMAIL_RECIPIENTS } from "@/lib/mailto";

export const runtime = "nodejs";

const MAX_MESSAGE = 12_000;

function getRecipients(): string[] {
  const raw = process.env.INQUIRY_TO_EMAILS;
  if (raw?.trim()) {
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [...INQUIRY_EMAIL_RECIPIENTS];
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { ok: false, code: "EMAIL_NOT_CONFIGURED" as const },
      { status: 503 }
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, code: "INVALID_JSON" }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || !("kind" in payload)) {
    return NextResponse.json({ ok: false, code: "INVALID_BODY" }, { status: 400 });
  }

  const kind = (payload as { kind: string }).kind;
  const resend = new Resend(apiKey);
  const from =
    process.env.RESEND_FROM?.trim() ||
    "Hualing Website <onboarding@resend.dev>";
  const to = getRecipients();

  try {
    if (kind === "quick") {
      const subject = "[Hualing] Quick quote — contact page";
      const text = `A visitor clicked "Email Us Now" on the contact page.

Please follow up with them if they also used the form, or reach out from this notification.

— hualing-diesel.com`;
      const { error } = await resend.emails.send({ from, to, subject, text });
      if (error) throw new Error(error.message);
      return NextResponse.json({ ok: true });
    }

    if (kind === "contact") {
      const p = payload as {
        name?: string;
        company?: string;
        email?: string;
        whatsapp?: string;
        subject?: string;
        message?: string;
      };
      const name = String(p.name || "").slice(0, 200);
      const company = String(p.company || "").slice(0, 200);
      const email = String(p.email || "").slice(0, 320);
      const whatsapp = String(p.whatsapp || "").slice(0, 120);
      const subjectLine = String(p.subject || "General inquiry").slice(0, 200);
      const message = String(p.message || "").slice(0, MAX_MESSAGE);

      if (!name || !company || !email || !message) {
        return NextResponse.json(
          { ok: false, code: "VALIDATION" },
          { status: 400 }
        );
      }

      const subject = `[Hualing] ${subjectLine}`;
      const text = `
Name: ${name}
Company: ${company}
Email: ${email}
WhatsApp: ${whatsapp || "—"}

Message:
${message}
`.trim();

      const { error } = await resend.emails.send({
        from,
        to,
        replyTo: email,
        subject,
        text,
      });
      if (error) throw new Error(error.message);
      return NextResponse.json({ ok: true });
    }

    if (kind === "quote") {
      const p = payload as {
        name?: string;
        company?: string;
        email?: string;
        whatsapp?: string;
        message?: string;
        items?: {
          productName?: string;
          oemNumber?: string;
          quantity?: number;
        }[];
      };
      const name = String(p.name || "").slice(0, 200);
      const company = String(p.company || "").slice(0, 200);
      const email = String(p.email || "").slice(0, 320);
      const whatsapp = String(p.whatsapp || "").slice(0, 120);
      const message = String(p.message || "").slice(0, MAX_MESSAGE);
      const items = Array.isArray(p.items) ? p.items.slice(0, 200) : [];

      if (!name || !company || !email || items.length === 0) {
        return NextResponse.json(
          { ok: false, code: "VALIDATION" },
          { status: 400 }
        );
      }

      const lines = items
        .map((i) => {
          const qty = Number(i.quantity) || 0;
          return `- ${String(i.productName || "").slice(0, 200)} (${String(i.oemNumber || "").slice(0, 120)}) x${qty}`;
        })
        .join("\n");

      const subject = `[Hualing] Quote request from ${company || name}`;
      const text = `
Name: ${name}
Company: ${company}
Email: ${email}
WhatsApp: ${whatsapp || "—"}

Products:
${lines}

Message: ${message || "—"}
`.trim();

      const { error } = await resend.emails.send({
        from,
        to,
        replyTo: email,
        subject,
        text,
      });
      if (error) throw new Error(error.message);
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: false, code: "UNKNOWN_KIND" }, { status: 400 });
  } catch (err) {
    console.error("inquiry email error", err);
    return NextResponse.json(
      { ok: false, code: "SEND_FAILED" },
      { status: 500 }
    );
  }
}
