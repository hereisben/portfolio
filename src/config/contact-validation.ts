export const CONTACT_INTERESTS = [
  "Job Opportunity",
  "Project Collaboration",
  "Professional Networking",
  "Other",
] as const;

const namePattern = new RegExp(
  String.raw`^\p{L}[\p{L}\p{M} .'-]*$`,
  "u"
);

export function isContactName(value: unknown): boolean {
  if (typeof value !== "string") return false;
  const name = value.trim();

  return (
    name.length >= 2 &&
    name.length <= 40 &&
    namePattern.test(name)
  );
}

export function isContactEmail(value: unknown): boolean {
  return (
    typeof value === "string" &&
    value.trim().length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  );
}

export function isContactMessage(value: unknown): boolean {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.trim().length <= 500
  );
}

export function isContactInterest(value: unknown): boolean {
  return CONTACT_INTERESTS.some((interest) => interest === value);
}

export function validateContactPayload(value: unknown) {
  if (!value || typeof value !== "object") return null;

  const payload = value as Record<string, unknown>;

  if (
    typeof payload.name !== "string" ||
    typeof payload.email !== "string" ||
    typeof payload.message !== "string" ||
    typeof payload.interest !== "string" ||
    !isContactName(payload.name) ||
    !isContactEmail(payload.email) ||
    !isContactMessage(payload.message) ||
    !isContactInterest(payload.interest)
  ) {
    return null;
  }

  return {
    name: payload.name.trim(),
    email: payload.email.trim(),
    message: payload.message.trim(),
    interest: payload.interest,
  };
}
