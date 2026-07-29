"use client";

import { useFormState, useFormStatus } from "react-dom";
import { subscribeNewsletter } from "@/app/actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="focus-ring rounded bg-tinta px-4 py-2 text-sm font-semibold text-papel disabled:opacity-60"
    >
      {pending ? "Enviando…" : "Suscribirme"}
    </button>
  );
}

export default function NewsletterForm() {
  const [state, formAction] = useFormState(subscribeNewsletter, undefined);

  if (state?.ok) {
    return <p className="max-w-xs text-sm font-medium text-acento2">Listo, ya estás suscripto.</p>;
  }

  return (
    <form action={formAction} className="flex max-w-xs flex-col gap-2">
      <label htmlFor="newsletter-email" className="font-mono text-xs uppercase tracking-wide text-acento2">
        Recibí lo más importante por mail
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="tu@email.com"
          className="focus-ring w-full rounded border border-tinta/25 bg-white px-3 py-2 text-sm"
        />
        <SubmitButton />
      </div>
      {state?.error ? (
        <p role="alert" className="text-sm text-urgente">
          {state.error}
        </p>
      ) : null}
    </form>
  );
}
