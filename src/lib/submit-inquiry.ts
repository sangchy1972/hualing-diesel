export type InquiryResponse =
  | { ok: true }
  | { ok: false; code: string };

export async function postInquiry(payload: object): Promise<InquiryResponse> {
  const res = await fetch("/api/inquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  let data: { ok?: boolean; code?: string } = {};
  try {
    data = (await res.json()) as { ok?: boolean; code?: string };
  } catch {
    /* ignore */
  }

  if (res.ok && data.ok) return { ok: true };
  return { ok: false, code: data.code || "UNKNOWN" };
}
