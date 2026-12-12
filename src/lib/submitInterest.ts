export type ParticipationOption =
  | "Volunteer"
  | "Collaborate"
  | "Partner"
  | "Share Story";

export interface InterestPayload {
  fullName: string;
  email: string;
  city: string;
  interest: ParticipationOption;
  message: string;
}

export interface SubmissionResult {
  ok: boolean;
  error?: string;
  fieldErrors?: Partial<Record<keyof InterestPayload, string>>;
}

/**
 * Submits the Expression of Interest payload to the Next.js API handler.
 * Isolated so it can be swapped cleanly when connecting an external CRM or mailer.
 */
export async function submitExpressionOfInterest(
  payload: InterestPayload
): Promise<SubmissionResult> {
  const response = await fetch("/api/interest", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data?.ok) {
    return {
      ok: false,
      error:
        data?.error ??
        "Something went wrong while submitting your interest. Please try again.",
      fieldErrors: data?.fieldErrors,
    };
  }

  return { ok: true };
}
