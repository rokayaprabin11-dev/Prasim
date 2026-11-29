"use client";

import { useActionState, useId } from "react";
import { CircleAlert, CircleCheck, Mail } from "lucide-react";
import { subscribeToNewsletter, type NewsletterState } from "@/app/blog/actions";

export type NewsletterCopy = {
  title: string;
  text: string;
  label: string;
  placeholder: string;
  button: string;
  sending: string;
  success: string;
  invalid: string;
  error: string;
};

const initial: NewsletterState = { status: "idle" };

// Newsletter panel from the blog mockup (pale green, envelope, email + navy
// button, paper plane on the right).
export function Newsletter({ copy }: { copy: NewsletterCopy }) {
  const [state, action, pending] = useActionState(subscribeToNewsletter, initial);
  const inputId = useId();
  const messageId = useId();
  const message =
    state.status === "error" ? (state.reason === "invalid" ? copy.invalid : copy.error) : undefined;

  return (
    <section aria-labelledby="newsletter-title" className="relative overflow-hidden rounded-3xl bg-linear-to-r from-primary-50 to-primary-100 p-6 sm:p-8 lg:p-10">
      <PaperPlane className="pointer-events-none absolute right-6 bottom-4 hidden w-56 md:block lg:right-12 lg:w-72" />
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6 md:max-w-[70%]">
        <span aria-hidden="true" className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
          <Mail className="size-9 text-accent-text" strokeWidth={1.75} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="newsletter-title" className="text-2xl font-bold tracking-[-0.01em] text-secondary-900 sm:text-3xl">
            {copy.title}
          </h2>
          <p className="mt-2 text-base leading-snug font-medium text-neutral-800 sm:text-lg">{copy.text}</p>

          {state.status === "success" ? (
            <p role="status" className="mt-5 flex items-start gap-2.5 rounded-2xl bg-white p-4 font-semibold text-secondary-900">
              <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 fill-brand text-white" />
              {copy.success}
            </p>
          ) : (
            <form action={action} noValidate className="mt-5">
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor={inputId} className="sr-only">
                  {copy.label}
                </label>
                <div className="relative flex-1">
                  <Mail aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-neutral-600" />
                  <input
                    id={inputId}
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    defaultValue={state.email}
                    placeholder={copy.placeholder}
                    aria-invalid={state.reason === "invalid" ? true : undefined}
                    aria-describedby={message ? messageId : undefined}
                    className="block min-h-12 w-full rounded-full border border-neutral-300 bg-surface py-3 pr-4 pl-12 text-base text-secondary-900 placeholder:text-neutral-600 focus:border-secondary-900"
                  />
                </div>
                {/* Honeypot */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor={`${inputId}-company`}>Leave this field empty</label>
                  <input id={`${inputId}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-btn-navy px-8 font-semibold text-on-btn-navy transition-colors hover:bg-btn-navy-hover disabled:cursor-wait disabled:opacity-80"
                >
                  {pending ? copy.sending : copy.button}
                </button>
              </div>
              {message && (
                <p id={messageId} role="alert" className="mt-3 flex items-center gap-2 text-sm font-semibold text-secondary-900">
                  <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
                  {message}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function PaperPlane({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 300 180" className={className}>
      <circle cx="250" cy="170" r="70" className="fill-primary-200" opacity="0.6" />
      <path
        d="M20 160C40 120 90 150 110 120S100 80 140 78 190 92 210 60"
        fill="none"
        className="stroke-primary-500"
        strokeWidth="3"
        strokeDasharray="8 8"
        strokeLinecap="round"
      />
      <path d="M200 52L292 10 252 92 236 66Z" className="fill-brand" />
      <path d="M236 66L292 10 226 72Z" className="fill-primary-600" />
      <path d="M226 72L236 66 240 86Z" className="fill-primary-700" />
    </svg>
  );
}
