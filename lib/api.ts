const defaultApiUrl = process.env.NODE_ENV === "production"
  ? "https://smart-waste-backend-lovat.vercel.app/api"
  : "http://localhost:5000/api";

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? defaultApiUrl;

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("greenloop-token") : null;
  const response = await fetch(`${API_URL}${path}`, { ...options, headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(options.headers ?? {}) }, cache: "no-store" });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message ?? "Something went wrong");
  return data as T;
}

export type Role = "ADMIN" | "OPERATOR" | "CUSTOMER";
export function normalizeRole(role: unknown): Role { const normalized = String(role ?? "CUSTOMER").toUpperCase(); return normalized === "ADMIN" || normalized === "OPERATOR" ? normalized : "CUSTOMER"; }
export type RequestStatus = "REQUESTED" | "APPROVED" | "REJECTED" | "SCHEDULED" | "COLLECTED" | "AWAITING_PAYMENT" | "PAID" | "COMPLETED" | "CANCELLED";
export type CategoryRecord = { _id: string; id?: string; name: string; description: string; imageUrl?: string; examples: string[]; pricePerKg: number; isActive: boolean };
export type AreaRecord = { _id: string; id?: string; name: string; city: string; description?: string; isActive: boolean };
export type RequestRecord = { _id: string; id?: string; createdAt?: string; requestNumber: string; items: { categoryId: string; categoryName: string; estimatedWeight: number; actualWeight?: number; pricePerKg: number; recyclableWeight?: number; nonRecyclableWeight?: number; processingStatus?: string }[]; pickupAddress: string; city: string; preferredDate: string; preferredTimeSlot: string; confirmedDate?: string; confirmedTimeSlot?: string; status: RequestStatus; paymentStatus: "UNPAID" | "PENDING" | "PAID" | "FAILED"; estimatedFee: number; finalFee?: number; rejectionReason?: string; collectionDate?: string; collectionNotes?: string; customerId?: { _id?: string; name: string; email: string; phone?: string }; operatorId?: { _id?: string; name: string; email: string; phone?: string } };

export const mockRequests = [
  { id: "r1", requestNumber: "GW-2026-4F8A1E", customer: "Nusrat Jahan", pickupAddress: "House 12, Dhanmondi", status: "SCHEDULED", estimatedFee: 780, categories: "Plastic · Paper", date: "18 Dec 2026" },
  { id: "r2", requestNumber: "GW-2026-8B2D7C", customer: "Mahin Rahman", pickupAddress: "Road 7, Banani", status: "AWAITING_PAYMENT", estimatedFee: 1240, categories: "Metal · Glass", date: "16 Dec 2026" },
  { id: "r3", requestNumber: "GW-2026-91C5D0", customer: "Tanzim Ahmed", pickupAddress: "Mirpur DOHS", status: "COMPLETED", estimatedFee: 540, categories: "Organic", date: "12 Dec 2026" },
];

export const categories = [
  { name: "Plastic", description: "Bottles, containers, packaging, and clean rigid plastic.", price: 42, color: "mint", examples: "PET bottles · Containers · Packaging" },
  { name: "Paper & Cardboard", description: "Clean paper, cartons, newspapers, and flattened boxes.", price: 28, color: "sand", examples: "Cartons · Newspapers · Office paper" },
  { name: "Glass", description: "Bottles and jars separated from other materials.", price: 35, color: "blue", examples: "Bottles · Jars · Glass containers" },
  { name: "Metal", description: "Aluminium cans, tins, and small household metal items.", price: 65, color: "violet", examples: "Cans · Tins · Small metal items" },
];
