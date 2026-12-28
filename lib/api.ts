// Covantum website -> VOH backend (only the /api/covantum/* routes).
// Set NEXT_PUBLIC_API_URL in .env.local (local) or .env.production (live).

// If no .env file is present (for example on a build server), live builds
// use the live backend and local dev uses the local backend.
const DEFAULT_API_URL =
  process.env.NODE_ENV === "production" ? "https://api.vohnetwork.com" : "http://localhost:5000";

const API_URL = (process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL).replace(/\/$/, "");

const FRIENDLY_ERROR = "Something went wrong. Please try again in a moment.";

export class ApiError extends Error {
  fields: string[];
  constructor(message: string, fields: string[] = []) {
    super(message);
    this.name = "ApiError";
    this.fields = fields;
  }
}

async function postJSON<T>(path: string, body: unknown): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } catch {
    throw new ApiError("We could not reach our server. Please check your internet connection and try again.");
  } finally {
    clearTimeout(timer);
  }

  let data: { error?: string; message?: string; fields?: string[] } & Record<string, unknown> = {};
  try {
    data = await res.json();
  } catch {
    // Non-JSON reply (for example a proxy error page)
  }

  if (!res.ok) {
    throw new ApiError(data.error || data.message || FRIENDLY_ERROR, data.fields || []);
  }
  return data as T;
}

// ---------- Inquiries ----------

export interface InquiryRequest {
  source: "home" | "contact";
  full_name: string;
  email: string;
  phone?: string;
  organization?: string;
  job_title?: string;
  organization_type?: string;
  area_of_interest?: string;
  message?: string;
  consent: boolean;
  /** Hidden anti-spam field. Real people leave it empty. */
  website?: string;
}

export function sendInquiry(payload: InquiryRequest) {
  return postJSON<{ message: string; inquiry_id?: number }>("/api/covantum/inquiries", payload);
}

// ---------- Newsletter ----------

export type SubscribeStatus = "subscribed" | "already_subscribed" | "resubscribed";

export function subscribeNewsletter(email: string, website = "", source = "footer") {
  return postJSON<{ message: string; status: SubscribeStatus }>("/api/covantum/newsletter/subscribe", {
    email,
    website,
    source,
  });
}

export function unsubscribeNewsletter(token: string) {
  return postJSON<{ message: string }>("/api/covantum/newsletter/unsubscribe", { token });
}
