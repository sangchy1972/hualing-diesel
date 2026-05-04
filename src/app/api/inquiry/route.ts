import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  DEFAULT_ADDITIONAL_INQUIRY_EMAILS,
  PRIMARY_INQUIRY_EMAIL,
} from "@/lib/mailto";

export const runtime = "nodejs";

const MAX_MESSAGE = 12_000;

function getAdditionalRecipients(): string[] {
  const raw = process.env.INQUIRY_TO_EMAILS;
  const primaryLc = PRIMARY_INQUIRY_EMAIL.toLowerCase();
  if (raw?.trim()) {
    const parsed = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .filter((e) => e.toLowerCase() !== primaryLc);
    return [...new Set(parsed)];
  }
  return [...DEFAULT_ADDITIONAL_INQUIRY_EMAILS];
}

async function sendInquiryEmails(
  resend: Resend,
  params: {
    from: string;
    replyTo?: string;
    subject: string;
    text: string;
  }
): Promise<void> {
  const { from, replyTo, subject, text } = params;
  const primary = await resend.emails.send({
    from,
    to: [PRIMARY_INQUIRY_EMAIL],
    ...(replyTo ? { replyTo } : {}),
    subject,
    text,
  });
  if (primary.error) {
    throw new Error(primary.error.message);
  }

  const additional = getAdditionalRecipients();
  if (additional.length === 0) return;

  const copy = await resend.emails.send({
    from,
    to: additional,
    ...(replyTo ? { replyTo } : {}),
    subject,
    text,
  });
  if (copy.error) {
    console.error("inquiry copy to additional recipients failed", copy.error);
  }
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

  try {
    if (kind === "quick") {
      const subject = "[Hualing] Quick quote — contact page";
      const text = `A visitor clicked "Email Us Now" on the contact page.

Please follow up with them if they also used the form, or reach out from this notification.

— hualing-diesel.com`;
      await sendInquiryEmails(resend, { from, subject, text });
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

      await sendInquiryEmails(resend, {
        from,
        replyTo: email,
        subject,
        text,
      });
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

      await sendInquiryEmails(resend, {
        from,
        replyTo: email,
        subject,
        text,
      });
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
