/** Guaranteed inbox for web-form inquiries (API sends here first; mailto fallback uses this only for client compatibility). */
export const PRIMARY_INQUIRY_EMAIL = "sales@hualing-diesel.com" as const;

/** Default extra copy; server also sends to these after the primary send succeeds. */
export const DEFAULT_ADDITIONAL_INQUIRY_EMAILS = ["1158419288@qq.com"] as const;

export const INQUIRY_EMAIL_RECIPIENTS = [
  PRIMARY_INQUIRY_EMAIL,
  ...DEFAULT_ADDITIONAL_INQUIRY_EMAILS,
] as const;

export function inquiryMailtoHref(subject?: string, body?: string): string {
  const to = PRIMARY_INQUIRY_EMAIL;
  if (subject === undefined && body === undefined) {
    return `mailto:${to}`;
  }
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const q = params.toString();
  return q ? `mailto:${to}?${q}` : `mailto:${to}`;
}
