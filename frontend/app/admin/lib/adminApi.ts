export interface AdminIdentity {
  id: string;
  name: string;
  email: string;
}

export type AdminSection = "contact" | "appointment" | "payment";

export interface AdminRecord {
  _id: string;
  [key: string]: unknown;
}

export interface AdminPageData {
  rows: AdminRecord[];
  total: number;
  page: number;
  totalPages: number;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://brc-clinic-website-37r3.vercel.app/";

interface ApiResponse {
  success: boolean;
  message?: string;
  [key: string]: unknown;
}

async function request<T extends ApiResponse>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      credentials: "include",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        ...init.headers,
      },
    });
  } catch {
    throw new Error("Unable to reach the admin service. Please try again.");
  }

  let result: T;
  try {
    result = (await response.json()) as T;
  } catch {
    throw new Error("The admin service returned an invalid response.");
  }

  if (!response.ok || !result.success) {
    throw new Error(result.message || "The admin request failed.");
  }

  return result;
}

export async function getAdminProfile(): Promise<AdminIdentity> {
  const result = await request<
    ApiResponse & { admin: AdminIdentity }
  >("/api/admin/profile");
  return result.admin;
}

export async function loginAdmin(
  email: string,
  password: string
): Promise<AdminIdentity> {
  const result = await request<
    ApiResponse & { admin: AdminIdentity }
  >("/api/admin/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  return result.admin;
}

export async function logoutAdmin(): Promise<void> {
  await request<ApiResponse>("/api/admin/logout", {
    method: "POST",
  });
}

export async function getAdminPage(
  section: AdminSection,
  page: number,
  limit: number,
  signal?: AbortSignal
): Promise<AdminPageData> {
  const query = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (section !== "payment") {
    query.set("formType", section);
  }

  const path =
    section === "payment"
      ? `/api/admin/payments?${query}`
      : `/api/users?${query}`;

  if (section === "payment") {
    const result = await request<
      ApiResponse & {
        payments: AdminRecord[];
        total: number;
        page: number;
        totalPages: number;
      }
    >(path, { signal });

    return {
      rows: result.payments,
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
    };
  }

  const result = await request<
    ApiResponse & {
      data: AdminRecord[];
      total: number;
      page: number;
      totalPages: number;
    }
  >(path, { signal });

  return {
    rows: result.data,
    total: result.total,
    page: result.page,
    totalPages: result.totalPages,
  };
}
