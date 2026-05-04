/** Inquiries are opened in the visitor's email client; both addresses receive the message when their client supports multiple To: recipients. */
export const INQUIRY_EMAIL_RECIPIENTS = [
  "sales@hualing-diesel.com",
  "1158419288@qq.com",
] as const;

export function inquiryMailtoHref(subject?: string, body?: string): string {
  const to = INQUIRY_EMAIL_RECIPIENTS.join(",");
  if (subject === undefined && body === undefined) {
    return `mailto:${to}`;
  }
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const q = params.toString();
  return q ? `mailto:${to}?${q}` : `mailto:${to}`;
}
