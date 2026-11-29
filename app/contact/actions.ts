"use server";

import { Resend } from "resend";
import { z } from "zod";

export type ContactField = "name" | "email" | "subject" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
  /** Echoed back so the form keeps what the user typed after a failed submit. */
  values?: Partial<Record<ContactField, string>>;
};

const schema = z.object({
  name: z.string().trim().min(2, { error: "Please enter your name." }).max(100),
  email: z.email({ error: "Please enter a valid email address." }).max(200),
  subject: z.string().trim().max(120).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, { error: "Please write a little more about your project (at least 10 characters)." })
    .max(5000, { error: "Please keep your message under 5,000 characters." }),
});

/**
 * Contact form handler. Env vars (see README):
 *   RESEND_API_KEY      Resend API key
 *   CONTACT_TO_EMAIL    where messages are delivered
 *   CONTACT_FROM_EMAIL  optional verified sender, e.g. "Prasim Tech <website@prasimtech.com>"
 */
export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  // Honeypot: real visitors never see or fill this field. Pretend it worked.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { status: "success", message: "sent" };
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: ContactState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as ContactField;
      fieldErrors[field] ??= issue.message;
    }
    return { status: "error", message: "invalid", fieldErrors, values: raw };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return { status: "error", message: "failed", values: raw };
  }

  const { name, email, subject, message } = parsed.data;
  // TODO(Prabin): verify prasimtech.com in Resend and set CONTACT_FROM_EMAIL.
  // Until then Resend's test sender only delivers to your own Resend account email.
  const from = process.env.CONTACT_FROM_EMAIL || "Prasim Tech Website <onboarding@resend.dev>";

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      replyTo: email,
      subject: `Website enquiry${subject ? `: ${subject}` : ""} (from ${name})`,
      text: [`Name: ${name}`, `Email: ${email}`, `Subject: ${subject || "(none)"}`, "", message].join("\n"),
    });
    if (error) {
      console.error("Contact form: Resend error", error);
      return { status: "error", message: "failed", values: raw };
    }
  } catch (err) {
    console.error("Contact form: send failed", err);
    return { status: "error", message: "failed", values: raw };
  }

  return { status: "success", message: "sent" };
}
