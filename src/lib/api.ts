const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export type GenerationMode = "photo" | "video";

export interface UploadResponse {
  jobId: string;
  mode: GenerationMode;
  message: string;
}

export interface PaymentCreateResponse {
  orderId: string;
  message: string;
}

export interface PaymentCaptureResponse {
  paymentToken: string;
  message: string;
}

export interface GenerateResponse {
  resultId: string;
  status: "processing" | "completed" | "failed";
  message: string;
}

export interface JobStatusResponse {
  resultId: string;
  status: "processing" | "completed" | "failed";
  mode: GenerationMode;
  message: string;
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data as T;
}

export async function uploadFiles(
  formData: FormData,
  lang: string
): Promise<UploadResponse> {
  formData.append("lang", lang);
  return request<UploadResponse>("/upload", {
    method: "POST",
    body: formData,
  });
}

export async function createPaymentOrder(
  jobId: string,
  mode: GenerationMode,
  lang: string
): Promise<PaymentCreateResponse> {
  return request<PaymentCreateResponse>("/process-payment/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jobId, mode, lang }),
  });
}

export async function capturePayment(
  jobId: string,
  orderId: string,
  lang: string
): Promise<PaymentCaptureResponse> {
  return request<PaymentCaptureResponse>("/process-payment/capture", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jobId, orderId, lang }),
  });
}

export async function generatePhoto(
  jobId: string,
  paymentToken: string,
  lang: string
): Promise<GenerateResponse> {
  return request<GenerateResponse>("/generate-photo", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jobId, paymentToken, lang }),
  });
}

export async function generateVideo(
  jobId: string,
  paymentToken: string,
  lang: string
): Promise<GenerateResponse> {
  return request<GenerateResponse>("/generate-video", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jobId, paymentToken, lang }),
  });
}

export async function pollJobStatus(
  resultId: string,
  lang: string
): Promise<JobStatusResponse> {
  return request<JobStatusResponse>(`/job/${resultId}?lang=${lang}`);
}

export function downloadUrl(resultId: string, lang: string): string {
  return `${API_URL}/download/${resultId}?lang=${lang}`;
}
