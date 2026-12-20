export type InquiryFormType = "contact" | "appointment";

export interface InquirySubmission {
  formType: InquiryFormType;
  name: string;
  phone: string;
  email?: string;
  message?: string;
  bodyWeight?: number;
  symptoms?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
}

interface ApiResponse {
  success: boolean;
  message?: string;
}

function isApiResponse(value: unknown): value is ApiResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "success" in value &&
    typeof value.success === "boolean" &&
    (!("message" in value) || typeof value.message === "string")
  );
}

export async function submitInquiry(
  submission: InquirySubmission
): Promise<void> {
  let response: Response;
  try {
    response = await fetch(`https://brc-clinic-website-37r3.vercel.app/api/users/appointment`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(submission),
    });
  } catch {
    throw new Error("Unable to reach the form service. Please try again later.");
  }

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an invalid response. Please try again.");
  }

  if (!isApiResponse(result)) {
    throw new Error("The server returned an invalid response. Please try again.");
  }

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Unable to submit your request.");
  }
}
