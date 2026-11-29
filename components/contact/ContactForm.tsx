"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { CircleAlert, CircleCheck, Send } from "lucide-react";
import { sendContactMessage, type ContactField, type ContactState } from "@/app/contact/actions";

export type ContactFormCopy = {
  name: string;
  email: string;
  subject: string;
  subjectPlaceholder: string;
  otherSubject: string;
  message: string;
  submit: string;
  sending: string;
  success: string;
  error: string;
};

type Props = {
  copy: ContactFormCopy;
  /** Service titles for the Subject dropdown, keyed by slug. */
  services: { slug: string; title: string }[];
  emailFallback: string;
};

const initialState: ContactState = { status: "idle" };

/** Reads ?service=<slug> (from the Services page buttons) to preselect the subject. */
export function ContactFormWithParams(props: Props) {
  const params = useSearchParams();
  const slug = params.get("service");
  const preset = props.services.find((s) => s.slug === slug)?.title;
  return <ContactForm {...props} defaultSubject={preset} />;
}

export function ContactForm({ copy, services, emailFallback, defaultSubject }: Props & { defaultSubject?: string }) {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);
  const errors = state.fieldErrors ?? {};
  const values = state.values ?? {};

  const fieldClass = (field: ContactField) =>
    `mt-1.5 block w-full rounded-xl border bg-neutral-50 px-4 py-3 text-base text-secondary-900 placeholder:text-neutral-600 focus:border-secondary-900 ${
      errors[field] ? "border-2 border-secondary-900" : "border-neutral-300"
    }`;

  const errorText = (field: ContactField) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-secondary-900">
        <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
        <span>
          <span className="sr-only">Error: </span>
          {errors[field]}
        </span>
      </p>
    ) : null;

  const describedBy = (field: ContactField) => (errors[field] ? `${field}-error` : undefined);

  if (state.status === "success") {
    return (
      <div role="status" className="flex items-start gap-3 rounded-2xl bg-primary-50 p-6 text-secondary-900">
        <CircleCheck aria-hidden="true" className="mt-0.5 size-6 shrink-0 fill-brand text-white" />
        <p className="font-semibold">{copy.success}</p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="space-y-5">
      {state.status === "error" && state.message === "failed" && (
        <div role="alert" className="flex items-start gap-3 rounded-2xl border-2 border-secondary-900 bg-secondary-50 p-4 text-secondary-900">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          <p className="font-semibold">
            {copy.error}{" "}
            <a href={`mailto:${emailFallback}`} className="underline underline-offset-4">
              {emailFallback}
            </a>
          </p>
        </div>
      )}
      {state.status === "error" && state.message === "invalid" && (
        <p role="alert" className="sr-only">
          Please fix the highlighted fields.
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-semibold text-secondary-900">
            {copy.name} <span aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={values.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            className={fieldClass("name")}
          />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="email" className="font-semibold text-secondary-900">
            {copy.email} <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={values.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            className={fieldClass("email")}
          />
          {errorText("email")}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="font-semibold text-secondary-900">
          {copy.subject}
        </label>
        <select
          id="subject"
          name="subject"
          defaultValue={values.subject ?? defaultSubject ?? ""}
          className={fieldClass("subject")}
        >
          <option value="">{copy.subjectPlaceholder}</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value={copy.otherSubject}>{copy.otherSubject}</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="font-semibold text-secondary-900">
          {copy.message} <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          defaultValue={values.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy("message")}
          className={fieldClass("message")}
        />
        {errorText("message")}
      </div>

      {/* Honeypot: hidden from people and screen readers, bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-sm text-neutral-700">
        <span aria-hidden="true">*</span> Required fields
      </p>

      <button
        type="submit"
        disabled={pending}
        className="mx-auto flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-btn px-10 font-semibold text-on-btn transition-colors hover:bg-btn-hover disabled:cursor-wait disabled:opacity-80 sm:w-auto"
      >
        <Send aria-hidden="true" className="size-4" />
        {pending ? copy.sending : copy.submit}
      </button>
    </form>
  );
}
