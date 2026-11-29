"use server";

import { Resend } from "resend";
import { z } from "zod";

export type NewsletterState = { status: "idle" | "success" | "error"; reason?: "invalid" | "failed"; email?: string };

const emailSchema = z.email().max(200);

/**
 * Adds the email to a Resend segment (Resend → Audience → Segments).
 * Env vars: RESEND_API_KEY and RESEND_SEGMENT_ID (see README).
 */
export async function subscribeToNewsletter(_prev: NewsletterState, formData: FormData): Promise<NewsletterState> {
  const email = String(formData.get("email") ?? "").trim();

  // Honeypot: hidden from people; bots tend to fill it. Pretend it worked.
  if (String(formData.get("company") ?? "").trim() !== "") return { status: "success" };

  if (!emailSchema.safeParse(email).success) return { status: "error", reason: "invalid", email };

  const apiKey = process.env.RESEND_API_KEY;
  const segmentId = process.env.RESEND_SEGMENT_ID;
  if (!apiKey || !segmentId) {
    console.error("Newsletter: RESEND_API_KEY or RESEND_SEGMENT_ID is not set.");
    return { status: "error", reason: "failed", email };
  }

  try {
    const { error } = await new Resend(apiKey).contacts.create({ email, segments: [{ id: segmentId }] });
    // Already subscribed counts as success (don't reveal who is on the list).
    if (error && !/already exists/i.test(error.message)) {
      console.error("Newsletter: Resend error", error);
      return { status: "error", reason: "failed", email };
    }
  } catch (err) {
    console.error("Newsletter: request failed", err);
    return { status: "error", reason: "failed", email };
  }
  return { status: "success" };
}
