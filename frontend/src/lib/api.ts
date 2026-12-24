const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:5000";

const REQUEST_TIMEOUT_MS = 12000;

export interface InquiryPayload {
  name: string;
  email: string;
  phone?: string;
  service: string;
  plan?: string;
  subject?: string;
  message: string;
  type?: "project" | "support";
  website?: string; // honeypot anti-bot field
}

export interface InquiryResponse {
  success: boolean;
  ticketId: string;
  status: string;
  createdAt: string;
  message: string;
}

export interface TicketStatusResponse {
  ticketId: string;
  service: string;
  subject: string;
  status: string;
  statusNote: string;
  createdAt: string;
  updatedAt: string;
}

export interface CareerApplyPayload {
  fullName: string;
  email: string;
  phone?: string;
  role: string;
  portfolioUrl?: string;
  experience?: string;
  note?: string;
  website?: string; // honeypot anti-bot field
}

export interface CareerApplyResponse {
  success: boolean;
  applicationId: string;
  message: string;
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...init,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers || {}),
      },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error || `Request failed (${res.status})`);
    }
    return data as T;
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      throw new Error(
        "Server took too long to respond (Render free tier may be waking up). Please retry in a few seconds or message us on WhatsApp."
      );
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResponse> {
  return requestJson<InquiryResponse>("/api/inquiries", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function lookupTicket(ticketId: string): Promise<TicketStatusResponse> {
  return requestJson<TicketStatusResponse>(
    `/api/inquiries/status/${encodeURIComponent(ticketId.trim().toUpperCase())}`
  );
}

export async function submitCareerApplication(
  payload: CareerApplyPayload
): Promise<CareerApplyResponse> {
  return requestJson<CareerApplyResponse>("/api/careers/apply", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
